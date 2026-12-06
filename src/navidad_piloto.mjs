// navidad_piloto.mjs — PILOTO de la línea de Navidad de Giros del Sur (réplica del enfoque de SET con la marca Giros).
// Renderiza 3 historias + 3 posts a preview/navidad/ con la tasa real. No publica nada.
import { getSeries } from "./data.mjs";
import { H } from "./templates.mjs";
import { renderPage, closeBrowser } from "./render.mjs";
const { logo, cta, hl, flagsRow, rateFmt, conv, money, bgGreen, bgGraf, bgCream, orb } = H;

const RED = "#C9372C", GOLD = "#F2B92F";
const mo = (s) => `##${s}##`;
const page = (w, h, cls, inner) => `<!doctype html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=${w},height=${h}"><link rel="stylesheet" href="kit.css"></head><body class="${cls}"><div id="root">${inner}</div></body></html>`;
const hlx = (s, c = GOLD) => s.replace(/##(.+?)##/g, `<span style="color:${c}">$1</span>`);

// guirnalda de luces (borde superior) y copos
const luces = (w) => {
  const cols = ["#fff", GOLD, "#7FD1FF", "#FF7A7A", "#B6DC7A"];
  let s = `<svg class="abs" style="left:0;top:0" width="${w}" height="90" viewBox="0 0 ${w} 90"><path d="M0 18 Q${w / 4} 62 ${w / 2} 18 T${w} 18" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="3"/>`;
  for (let i = 0; i < 14; i++) { const x = (i + .5) * (w / 14), t = x / w, y = 18 + 44 * Math.sin(Math.PI * (t * 2 % 1)) * (t * 2 % 1 > 0 ? 1 : 0); s += `<circle cx="${x.toFixed(0)}" cy="${(y + 10).toFixed(0)}" r="9" fill="${cols[i % 5]}"/><circle cx="${x.toFixed(0)}" cy="${(y + 10).toFixed(0)}" r="20" fill="${cols[i % 5]}" opacity=".22"/>`; }
  return s + `</svg>`;
};
const copos = (n, w, h) => Array.from({ length: n }, (_, i) => { const x = (i * 197 + 60) % w, y = (i * 331 + 120) % h, r = 5 + (i % 4) * 3; return `<div class="abs" style="left:${x}px;top:${y}px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;background:rgba(255,255,255,.55)"></div>`; }).join("");

const arbol = (w) => `<svg width="${w}" viewBox="0 0 200 260"><polygon points="100,20 150,90 125,90 165,150 135,150 180,215 20,215 65,150 35,150 75,90 50,90" fill="#2E7D3A"/><polygon points="100,20 125,90 100,90" fill="#3FA04D"/><rect x="88" y="215" width="24" height="30" fill="#7A4A21"/><polygon points="100,2 106,16 122,16 109,25 114,40 100,31 86,40 91,25 78,16 94,16" fill="${GOLD}"/><circle cx="85" cy="110" r="7" fill="${RED}"/><circle cx="118" cy="140" r="7" fill="${GOLD}"/><circle cx="80" cy="175" r="7" fill="#7FD1FF"/><circle cx="125" cy="195" r="7" fill="${RED}"/></svg>`;
const bola = (w, x) => `<svg width="${w}" viewBox="0 0 300 380"><rect x="130" y="0" width="40" height="40" rx="8" fill="${GOLD}"/><line x1="150" y1="-200" x2="150" y2="0" stroke="${GOLD}" stroke-width="4"/><circle cx="150" cy="215" r="150" fill="url(#bg)"/><defs><radialGradient id="bg" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#FFE38A"/><stop offset=".55" stop-color="#F2B92F"/><stop offset="1" stop-color="#B8790A"/></radialGradient></defs><ellipse cx="100" cy="140" rx="38" ry="22" fill="#fff" opacity=".35" transform="rotate(-30 100 140)"/></svg>`;
const calendario = (n, label = "días para Navidad") => `<div class="m" style="width:300px;background:#fff;border-radius:34px;overflow:hidden;box-shadow:0 22px 50px rgba(0,0,0,.35);text-align:center"><div style="background:${RED};color:#fff;font-weight:800;font-size:32px;padding:14px">Faltan</div><div style="font-weight:900;font-size:150px;line-height:1.05;color:var(--grafito)">${n}</div><div style="font-weight:700;font-size:28px;color:var(--gray);padding-bottom:22px">${label}</div></div>`;
const regalo = (w) => `<svg width="${w}" viewBox="0 0 220 220"><rect x="20" y="90" width="180" height="120" rx="12" fill="${RED}"/><rect x="95" y="90" width="30" height="120" fill="${GOLD}"/><rect x="10" y="62" width="200" height="40" rx="12" fill="#E24A3E"/><rect x="95" y="62" width="30" height="40" fill="${GOLD}"/><path d="M110 62 C70 10 30 40 95 62 M110 62 C150 10 190 40 125 62" fill="none" stroke="${GOLD}" stroke-width="14" stroke-linecap="round"/></svg>`;
const foot = (dark = true) => `<div class="m abs" style="left:70px;right:70px;bottom:44px;display:flex;justify-content:space-between;font-weight:700;font-size:25px;color:${dark ? "rgba(255,255,255,.88)" : "var(--gray)"}"><span>@girosdelsur</span><span>girosdelsur.com</span></div>`;
const aviso = (x, dark = true) => `<div class="abs" style="left:70px;right:70px;bottom:92px;text-align:center;font-weight:500;font-size:22px;line-height:1.3;color:${dark ? "rgba(255,255,255,.78)" : "var(--gray)"}">Tasa del momento de publicación (${x.hh}). Se actualiza automáticamente en tiempo real: la tasa real es la que ves en girosdelsur.com.</div>`;
const chipTasa = (x, c) => `<span class="m" style="display:inline-flex;align-items:center;gap:14px;background:rgba(255,255,255,.95);color:var(--grafito);font-weight:700;font-size:28px;padding:10px 24px 10px 14px;border-radius:999px">${flagsRow(c, 44)} Tasa de las ${x.hh}</span>`;
const fotoCapa = (f, pos) => `<img src="assets/photos/navidad/${f}.jpg" class="abs" style="left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${pos}">`;

// ---------- HISTORIAS ----------
// 1 · foto (9:00)
const sFoto = (x) => { const c = x.cor; return page(1080, 1920, "story", `${fotoCapa("videollamada", "50% 40%")}
  <div class="abs" style="inset:0;background:linear-gradient(to bottom,rgba(44,54,68,.35) 0%,rgba(44,54,68,0) 25%,rgba(44,54,68,.1) 45%,rgba(30,38,48,.92) 100%)"></div>
  ${logo("white-t", 70, "left:70px;top:84px")}
  <div class="abs" style="left:70px;right:70px;top:1010px"><div class="m" style="font-weight:800;font-size:84px;line-height:1.06;color:#fff;letter-spacing:-.02em">${hlx("Diciembre se vive en familia, ##aunque sea a distancia##")}</div>
  <div style="margin-top:36px">${chipTasa(x, c)}</div>
  <div class="m" style="font-weight:900;font-size:150px;letter-spacing:-.03em;color:#fff;margin-top:14px;line-height:1">${rateFmt(c, x.cur)} <span style="font-size:64px;color:${GOLD}">Bs</span></div>
  <div style="font-weight:600;font-size:34px;color:#fff;margin-top:8px">Con <b class="m">${money(c, 100000)}</b> reciben <b class="m" style="color:${GOLD}">${conv(x, 100000)} Bs</b></div>
  <div style="margin-top:36px">${cta("ENVÍA EN GIROSDELSUR.COM", RED)}</div></div>${aviso(x)}${foot()}`); };

// 2 · ícono (mediodía): bola dorada con la tasa
const sIcono = (x) => { const c = x.cor; return page(1080, 1920, "story", `${bgGreen}${luces(1080)}${copos(18, 1080, 1920)}
  ${logo("white-t", 70, "left:50%;top:120px;transform:translateX(-50%)")}
  <div class="m abs" style="left:70px;right:70px;top:250px;text-align:center;font-weight:800;font-size:92px;line-height:1.05;color:#fff">Esta Navidad, ${hlx("##que llegue a casa##", "var(--grafito)")}</div>
  <div class="abs" style="left:50%;top:560px;transform:translateX(-50%);filter:drop-shadow(0 30px 40px rgba(0,0,0,.3))">${bola(640)}</div>
  <div class="m abs" style="left:0;right:0;top:870px;text-align:center;color:#7A4A06"><div style="font-weight:700;font-size:34px">Tasa de las ${x.hh}</div><div style="font-weight:900;font-size:118px;letter-spacing:-.03em;line-height:1">${rateFmt(c, x.cur)}</div><div style="font-weight:800;font-size:40px">Bs por 1 CLP</div></div>
  <div class="abs" style="left:70px;right:70px;top:1500px;text-align:center"><div style="font-weight:600;font-size:34px;color:#fff;margin-bottom:26px">Con <b class="m">${money(c, 100000)}</b> reciben <b class="m">${conv(x, 100000)} Bs</b></div>${cta("ENVÍA EN GIROSDELSUR.COM", "var(--grafito)")}</div>${aviso(x)}${foot()}`); };

// 3 · cierre: calendario + horario
const sCierre = (x) => { const c = x.cor; return page(1080, 1920, "story", `${bgGraf}${copos(20, 1080, 1920)}${luces(1080)}
  ${logo("white-t", 70, "left:50%;top:120px;transform:translateX(-50%)")}
  <div class="abs" style="left:50%;top:300px;transform:translateX(-50%) rotate(-3deg)">${calendario(18)}</div>
  <div class="m abs" style="left:70px;right:70px;top:760px;text-align:center;font-weight:800;font-size:84px;line-height:1.06;color:#fff">Hoy enviamos ${hlx("##hasta las 20:00##", "var(--green)")}</div>
  <div class="abs" style="left:70px;right:70px;top:1020px;background:#fff;border-radius:44px;padding:40px;text-align:center;box-shadow:0 26px 60px rgba(0,0,0,.4)">${chipTasa(x, c).replace("rgba(255,255,255,.95)", "rgba(144,193,73,.16)")}<div class="m" style="font-weight:900;font-size:130px;letter-spacing:-.03em;color:var(--green-d);line-height:1.1;margin-top:10px">${rateFmt(c, x.cur)} <span style="font-size:56px;color:var(--grafito)">Bs</span></div><div style="font-weight:600;font-size:32px;color:var(--grafito)">100.000 CLP → ${conv(x, 100000)} Bs</div></div>
  <div class="abs" style="left:70px;right:70px;top:1500px;text-align:center">${cta("ENVÍA EN GIROSDELSUR.COM", RED)}</div>${aviso(x)}${foot()}`); };

// ---------- POSTS ----------
const pFoto = (x) => { const c = x.cor; return page(1080, 1350, "feed", `${fotoCapa("reunidos_arbol", "50% 30%")}
  <div class="abs" style="inset:0;background:linear-gradient(to bottom,rgba(44,54,68,.3) 0%,rgba(44,54,68,0) 30%,rgba(30,38,48,.9) 100%)"></div>
  ${logo("white-t", 62, "left:64px;top:56px")}
  <div class="abs" style="left:64px;right:64px;top:700px"><div class="m" style="font-weight:800;font-size:74px;line-height:1.06;color:#fff;letter-spacing:-.02em">${hlx("Que este año ##nadie falte en la mesa##")}</div>
  <div style="margin-top:26px">${chipTasa(x, c)}</div>
  <div class="m" style="font-weight:900;font-size:120px;letter-spacing:-.03em;color:#fff;line-height:1.05;margin-top:8px">${rateFmt(c, x.cur)} <span style="font-size:52px;color:${GOLD}">Bs</span></div>
  <div style="font-weight:600;font-size:30px;color:#fff">Con <b class="m">${money(c, 100000)}</b> reciben <b class="m" style="color:${GOLD}">${conv(x, 100000)} Bs</b></div></div>${aviso(x).replace("bottom:92px", "bottom:84px")}${foot()}`); };

const pIcono = (x) => { const c = x.cor; return page(1080, 1350, "feed", `${bgGreen}${luces(1080)}${copos(14, 1080, 1350)}
  ${logo("white-t", 62, "left:64px;top:110px")}
  <div class="abs" style="right:70px;top:110px">${calendario(18).replace('width:300px', 'width:230px').replace('font-size:150px', 'font-size:110px')}</div>
  <div class="m abs" style="left:64px;top:310px;width:620px;font-weight:800;font-size:92px;line-height:1.05;color:#fff;letter-spacing:-.02em">La tasa de ${hlx("##Navidad##", "var(--grafito)")}</div>
  <div class="abs" style="right:50px;top:520px;filter:drop-shadow(0 20px 30px rgba(0,0,0,.3))">${arbol(330)}</div>
  <div class="abs" style="left:64px;top:520px"><div>${chipTasa(x, c)}</div><div class="m" style="font-weight:900;font-size:128px;letter-spacing:-.03em;color:#fff;line-height:1.05;margin-top:12px">${rateFmt(c, x.cur)}</div><div class="m" style="font-weight:700;font-size:38px;color:#fff">bolívares por cada 1 CLP</div></div>
  <div class="abs" style="left:64px;right:64px;top:960px;background:#fff;border-radius:34px;padding:26px 40px;box-shadow:0 20px 50px rgba(0,0,0,.25)">${[50000, 100000].map((a, i) => `<div class="m" style="display:flex;justify-content:space-between;font-weight:700;font-size:38px;padding:12px 0;${i ? "border-top:2px dashed #ddd" : ""}"><span>${f2(a)} CLP</span><span style="color:var(--green-d)">${conv(x, a)} Bs</span></div>`).join("")}</div>
  ${aviso(x).replace("bottom:92px", "bottom:84px")}${foot()}`); };
const f2 = (n) => n.toLocaleString("es-CL");

// saludo 24-dic: sin tasa
const pSaludo = () => page(1080, 1350, "feed", `${fotoCapa("celular_arbol", "50% 40%")}
  <div class="abs" style="inset:0;background:linear-gradient(to bottom,rgba(44,54,68,.35) 0%,rgba(44,54,68,.15) 40%,rgba(30,38,48,.92) 100%)"></div>
  ${logo("white-t", 62, "left:64px;top:56px")}
  <div class="abs" style="left:64px;right:64px;top:760px"><div class="m" style="font-weight:800;font-size:96px;line-height:1.05;color:#fff;letter-spacing:-.02em">¡Feliz ${hlx("##Navidad##")}!</div>
  <div style="font-weight:500;font-size:34px;line-height:1.38;color:#fff;margin-top:26px">Para los que celebran lejos y para los que esperan en casa. Gracias por confiarnos lo más importante: tu familia.</div>
  <div class="m" style="font-weight:700;font-size:28px;color:var(--green-l);margin-top:28px">— El equipo de Giros del Sur</div></div>${foot()}`);

const x = { ...(await getSeries("CLP", "BS")), cor: H.CORRIDORS?.BS };
const { CORRIDORS } = await import("./templates.mjs");
x.cor = CORRIDORS.BS;
const out = "preview/navidad";
const P = [["s1_foto", sFoto, 1920], ["s2_icono", sIcono, 1920], ["s3_cierre", sCierre, 1920], ["p1_foto", pFoto, 1350], ["p2_icono", pIcono, 1350], ["p3_saludo-24dic", pSaludo, 1350]];
for (const [n, fn, h] of P) { await renderPage(fn(x), { width: 1080, height: h, out: `${out}/${n}.jpg` }); console.log("ok", n); }
await closeBrowser();
