// navidad.mjs — línea de Navidad y fin de año de Giros del Sur (réplica del enfoque de SET con la marca Giros: verde/grafito/crema + acento rojo y dorado).
// Qué hace: cada día de la temporada reemplaza 3 historias (primera, de la mitad y última del día) y suma 1 post de feed con la tasa en vivo.
// Se activa con config.json → navidad { activa, desde, hasta }. Si no existe o activa=false, el bot funciona como siempre.
import { H } from "./templates.mjs";
const { logo, cta, flagsRow, rateFmt, conv, money, bgGreen, bgGraf } = H;

const RED = "#C9372C", RED_D = "#9E2320", GOLD = "#F2B92F";
const bgRed = `<div class="abs" style="inset:0;background:linear-gradient(160deg,#D8453A 0%,#C9372C 55%,#A82722 100%)"></div>`;
const hlx = (s, c = GOLD) => s.replace(/##(.+?)##/g, `<span style="color:${c}">$1</span>`);
const page = (w, h, cls, inner) => `<!doctype html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=${w},height=${h}"><link rel="stylesheet" href="kit.css"></head><body class="${cls}"><div id="root">${inner}</div></body></html>`;
const f0 = (n) => n.toLocaleString("es-CL");

// ---------- decoración ----------
const luces = (w) => {
  const cols = ["#fff", GOLD, "#7FD1FF", "#FF9A9A", "#B6DC7A"];
  let s = `<svg class="abs" style="left:0;top:0" width="${w}" height="90" viewBox="0 0 ${w} 90"><path d="M0 18 Q${w / 4} 62 ${w / 2} 18 T${w} 18" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="3"/>`;
  for (let i = 0; i < 14; i++) { const x = (i + .5) * (w / 14), t = (x / w * 2) % 1, y = 18 + 44 * Math.sin(Math.PI * t); s += `<circle cx="${x.toFixed(0)}" cy="${(y + 10).toFixed(0)}" r="9" fill="${cols[i % 5]}"/><circle cx="${x.toFixed(0)}" cy="${(y + 10).toFixed(0)}" r="20" fill="${cols[i % 5]}" opacity=".22"/>`; }
  return s + `</svg>`;
};
const copos = (n, w, h) => Array.from({ length: n }, (_, i) => { const x = (i * 197 + 60) % (w - 40), y = (i * 331 + 120) % (h - 200) + 100, r = 5 + (i % 4) * 3; return `<div class="abs" style="left:${x}px;top:${y}px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;background:rgba(255,255,255,.5)"></div>`; }).join("");
const arbol = (w) => `<svg width="${w}" viewBox="0 0 200 260"><polygon points="100,20 150,90 125,90 165,150 135,150 180,215 20,215 65,150 35,150 75,90 50,90" fill="#2E7D3A"/><polygon points="100,20 125,90 100,90" fill="#3FA04D"/><rect x="88" y="215" width="24" height="30" fill="#7A4A21"/><polygon points="100,2 106,16 122,16 109,25 114,40 100,31 86,40 91,25 78,16 94,16" fill="${GOLD}"/><circle cx="85" cy="110" r="7" fill="${RED}"/><circle cx="118" cy="140" r="7" fill="${GOLD}"/><circle cx="80" cy="175" r="7" fill="#7FD1FF"/><circle cx="125" cy="195" r="7" fill="${RED}"/></svg>`;
const bola = (w) => `<svg width="${w}" viewBox="0 0 300 380"><defs><radialGradient id="bg" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#FFE38A"/><stop offset=".55" stop-color="#F2B92F"/><stop offset="1" stop-color="#B8790A"/></radialGradient></defs><rect x="130" y="0" width="40" height="40" rx="8" fill="${GOLD}"/><circle cx="150" cy="215" r="150" fill="url(#bg)"/><ellipse cx="100" cy="140" rx="38" ry="22" fill="#fff" opacity=".35" transform="rotate(-30 100 140)"/></svg>`;
const regalo = (w) => `<svg width="${w}" viewBox="0 0 220 220"><rect x="20" y="90" width="180" height="120" rx="12" fill="#fff"/><rect x="95" y="90" width="30" height="120" fill="${GOLD}"/><rect x="10" y="62" width="200" height="40" rx="12" fill="#F3EFE6"/><rect x="95" y="62" width="30" height="40" fill="${GOLD}"/><path d="M110 62 C70 10 30 40 95 62 M110 62 C150 10 190 40 125 62" fill="none" stroke="${GOLD}" stroke-width="14" stroke-linecap="round"/></svg>`;
const copas = (w) => `<svg width="${w}" viewBox="0 0 260 260"><g transform="rotate(-14 90 140)"><path d="M55 30h70l-8 80q-4 30-27 34-23-4-27-34z" fill="#FFE9A8" stroke="#fff" stroke-width="5"/><rect x="87" y="144" width="6" height="60" fill="#fff"/><rect x="62" y="204" width="56" height="8" rx="4" fill="#fff"/></g><g transform="rotate(14 170 140)"><path d="M135 30h70l-8 80q-4 30-27 34-23-4-27-34z" fill="${GOLD}" stroke="#fff" stroke-width="5"/><rect x="167" y="144" width="6" height="60" fill="#fff"/><rect x="142" y="204" width="56" height="8" rx="4" fill="#fff"/></g><circle cx="130" cy="14" r="6" fill="#fff"/><circle cx="105" cy="6" r="4" fill="${GOLD}"/><circle cx="158" cy="8" r="5" fill="#fff"/></svg>`;
const calendario = (n, head, label, w = 300, num = 150) => `<div class="m" style="width:${w}px;background:#fff;border-radius:34px;overflow:hidden;box-shadow:0 22px 50px rgba(0,0,0,.35);text-align:center"><div style="background:${RED};color:#fff;font-weight:800;font-size:${w * .107}px;padding:14px">${head}</div><div style="font-weight:900;font-size:${num}px;line-height:1.05;color:var(--grafito)">${n}</div><div style="font-weight:700;font-size:${w * .093}px;color:var(--gray);padding-bottom:22px">${label}</div></div>`;

// ---------- piezas comunes ----------
const foot = () => `<div class="m abs" style="left:70px;right:70px;bottom:44px;display:flex;justify-content:space-between;font-weight:700;font-size:25px;color:rgba(255,255,255,.9)"><span>@girosdelsur</span><span>girosdelsur.com</span></div>`;
const aviso = (x, b = 92) => `<div class="abs" style="left:70px;right:70px;bottom:${b}px;text-align:center;font-weight:500;font-size:22px;line-height:1.3;color:rgba(255,255,255,.8)">Tasa del momento de publicación (${x.hh}). Se actualiza automáticamente en tiempo real: la tasa real es la que ves en girosdelsur.com.</div>`;
const chipTasa = (x, c, bg = "rgba(255,255,255,.95)") => `<span class="m" style="display:inline-flex;align-items:center;gap:14px;background:${bg};color:var(--grafito);font-weight:700;font-size:28px;padding:10px 24px 10px 14px;border-radius:999px">${flagsRow(c, 44)} Tasa de las ${x.hh}</span>`;
const unit1 = (c) => `${c.base === 1000 ? "1.000" : "1"} ${c.fromUnit}`;
const ejemplo = (x, c) => { const a = c.key === "BS" ? 100000 : c.amounts[1]; return { a, txt: `Con <b class="m">${money(c, a)}</b> reciben <b class="m" style="color:${GOLD}">${conv(x, a)} ${c.unit}</b>` }; };
const fotoCapa = (f, pos = "50% 40%") => `<img src="assets/photos/navidad/${f}.jpg" class="abs" style="left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${pos}">`;
const BTN = (t, bg = RED) => cta(t, bg);

// ---------- HISTORIAS (1080x1920) ----------
// o = { titulo, foto, nDias, head, label, cierre }
const S = {
  foto: (x, o) => { const c = x.cor, e = ejemplo(x, c); return page(1080, 1920, "story", `${fotoCapa(o.foto, o.pos)}
    <div class="abs" style="inset:0;background:linear-gradient(to bottom,rgba(44,54,68,.35) 0%,rgba(44,54,68,0) 25%,rgba(44,54,68,.1) 45%,rgba(30,38,48,.92) 100%)"></div>
    ${logo("white-t", 70, "left:70px;top:84px")}
    <div class="abs" style="left:70px;right:70px;top:1000px"><div class="m" style="font-weight:800;font-size:84px;line-height:1.06;color:#fff;letter-spacing:-.02em">${hlx(o.titulo)}</div>
    <div style="margin-top:34px">${chipTasa(x, c)}</div>
    <div class="m" style="font-weight:900;font-size:150px;letter-spacing:-.03em;color:#fff;margin-top:12px;line-height:1">${rateFmt(c, x.cur)} <span style="font-size:64px;color:${GOLD}">${c.unit}</span></div>
    <div style="font-weight:600;font-size:34px;color:#fff;margin-top:8px">${e.txt}</div>
    <div style="margin-top:34px">${BTN("ENVÍA EN GIROSDELSUR.COM")}</div></div>${aviso(x)}${foot()}`); },

  bola: (x, o) => { const c = x.cor, e = ejemplo(x, c); return page(1080, 1920, "story", `${bgGreen}${luces(1080)}${copos(16, 1080, 1920)}
    ${logo("white-t", 70, "left:50%;top:120px;transform:translateX(-50%)")}
    <div class="m abs" style="left:70px;right:70px;top:250px;text-align:center;font-weight:800;font-size:92px;line-height:1.05;color:#fff">${hlx(o.titulo, "var(--grafito)")}</div>
    <div class="abs" style="left:50%;top:560px;transform:translateX(-50%);filter:drop-shadow(0 30px 40px rgba(0,0,0,.3))">${bola(640)}</div>
    <div class="m abs" style="left:0;right:0;top:880px;text-align:center;color:#7A4A06"><div style="font-weight:700;font-size:34px">Tasa de las ${x.hh}</div><div style="font-weight:900;font-size:${rateFmt(c, x.cur).length > 9 ? 100 : 116}px;letter-spacing:-.03em;line-height:1">${rateFmt(c, x.cur)}</div><div style="font-weight:800;font-size:38px">${c.unit} por ${unit1(c)}</div></div>
    <div class="abs" style="left:70px;right:70px;top:1500px;text-align:center"><div style="font-weight:600;font-size:34px;color:#fff;margin-bottom:26px">${e.txt.replace(`color:${GOLD}`, "color:var(--grafito)")}</div>${BTN("ENVÍA EN GIROSDELSUR.COM", "var(--grafito)")}</div>${aviso(x)}${foot()}`); },

  regalo: (x, o) => { const c = x.cor, e = ejemplo(x, c); return page(1080, 1920, "story", `${bgRed}${luces(1080)}${copos(16, 1080, 1920)}
    ${logo("white-t", 70, "left:50%;top:120px;transform:translateX(-50%)")}
    <div class="m abs" style="left:70px;right:70px;top:250px;text-align:center;font-weight:800;font-size:92px;line-height:1.05;color:#fff">${hlx(o.titulo)}</div>
    <div class="abs" style="left:50%;top:620px;transform:translateX(-50%);filter:drop-shadow(0 30px 40px rgba(0,0,0,.35))">${regalo(600)}</div>
    <div class="abs" style="left:560px;top:690px;transform:rotate(7deg);background:#fff;border-radius:26px;padding:22px 28px;box-shadow:0 18px 40px rgba(0,0,0,.3);text-align:center"><div style="font-weight:600;font-size:22px;color:var(--gray)">Para: mi familia</div><div class="m" style="font-weight:900;font-size:64px;color:${RED};line-height:1.1">${rateFmt(c, x.cur)} <span style="font-size:30px;color:var(--grafito)">${c.unit}</span></div><div style="font-weight:600;font-size:22px;color:var(--gray)">por ${unit1(c)} · tasa de las ${x.hh}</div></div>
    <div class="abs" style="left:70px;right:70px;top:1500px;text-align:center"><div style="font-weight:600;font-size:34px;color:#fff;margin-bottom:26px">${e.txt.replace(`color:${GOLD}`, "color:#fff")}</div>${BTN("ENVÍA EN GIROSDELSUR.COM", "var(--grafito)")}</div>${aviso(x)}${foot()}`); },

  arbol: (x, o) => { const c = x.cor, e = ejemplo(x, c); return page(1080, 1920, "story", `${bgGraf}${luces(1080)}${copos(22, 1080, 1920)}
    ${logo("white-t", 70, "left:50%;top:120px;transform:translateX(-50%)")}
    <div class="m abs" style="left:70px;right:70px;top:250px;text-align:center;font-weight:800;font-size:96px;line-height:1.05;color:#fff">${hlx(o.titulo, "var(--green)")}</div>
    <div class="abs" style="left:50%;top:560px;transform:translateX(-50%);filter:drop-shadow(0 30px 40px rgba(0,0,0,.4))">${arbol(520)}</div>
    <div class="abs" style="left:70px;right:70px;top:1180px;background:#fff;border-radius:44px;padding:34px;text-align:center;box-shadow:0 26px 60px rgba(0,0,0,.4)">${chipTasa(x, c, "rgba(144,193,73,.16)")}<div class="m" style="font-weight:900;font-size:${rateFmt(c, x.cur).length > 9 ? 110 : 128}px;letter-spacing:-.03em;color:var(--green-d);line-height:1.1;margin-top:8px">${rateFmt(c, x.cur)} <span style="font-size:52px;color:var(--grafito)">${c.unit}</span></div><div style="font-weight:600;font-size:30px;color:var(--grafito)">${money(c, e.a)} → ${conv(x, e.a)} ${c.unit}</div></div>
    <div class="abs" style="left:70px;right:70px;top:1560px;text-align:center">${BTN("ENVÍA EN GIROSDELSUR.COM")}</div>${aviso(x)}${foot()}`); },

  copas: (x, o) => { const c = x.cor, e = ejemplo(x, c); return page(1080, 1920, "story", `${bgGraf}<div class="abs" style="inset:0;background:radial-gradient(800px 600px at 50% 40%,rgba(242,185,47,.2),transparent 70%)"></div>${copos(26, 1080, 1920).replace(/rgba\(255,255,255,\.5\)/g, "rgba(242,185,47,.65)")}
    ${logo("white-t", 70, "left:50%;top:120px;transform:translateX(-50%)")}
    <div class="m abs" style="left:70px;right:70px;top:250px;text-align:center;font-weight:800;font-size:96px;line-height:1.05;color:#fff">${hlx(o.titulo)}</div>
    <div class="abs" style="left:50%;top:620px;transform:translateX(-50%);filter:drop-shadow(0 30px 40px rgba(0,0,0,.4))">${copas(560)}</div>
    <div class="abs" style="left:70px;right:70px;top:1260px;background:#fff;border-radius:44px;padding:34px;text-align:center;box-shadow:0 26px 60px rgba(0,0,0,.4)">${chipTasa(x, c, "rgba(144,193,73,.16)")}<div class="m" style="font-weight:900;font-size:${rateFmt(c, x.cur).length > 9 ? 110 : 128}px;letter-spacing:-.03em;color:var(--green-d);line-height:1.1;margin-top:8px">${rateFmt(c, x.cur)} <span style="font-size:52px;color:var(--grafito)">${c.unit}</span></div><div style="font-weight:600;font-size:30px;color:var(--grafito)">${money(c, e.a)} → ${conv(x, e.a)} ${c.unit}</div></div>
    <div class="abs" style="left:70px;right:70px;top:1620px;text-align:center">${BTN("ENVÍA EN GIROSDELSUR.COM")}</div>${aviso(x, 70).replace("bottom:70px", "bottom:100px")}${foot()}`); },

  // última historia del día: calendario + horario de hoy
  cierreIcono: (x, o) => { const c = x.cor, e = ejemplo(x, c); return page(1080, 1920, "story", `${o.fin || o.alt ? bgGraf : bgRed}${copos(20, 1080, 1920)}${luces(1080)}
    ${logo("white-t", 70, "left:50%;top:120px;transform:translateX(-50%)")}
    <div class="abs" style="left:50%;top:300px;transform:translateX(-50%) rotate(-3deg)">${calendario(o.nDias, o.head, o.label)}</div>
    <div class="m abs" style="left:70px;right:70px;top:780px;text-align:center;font-weight:800;font-size:84px;line-height:1.06;color:#fff">Hoy enviamos ${hlx(`##hasta las ${o.cierre}##`, o.fin || o.alt ? "var(--green)" : GOLD)}</div>
    <div class="abs" style="left:70px;right:70px;top:1040px;background:#fff;border-radius:44px;padding:36px;text-align:center;box-shadow:0 26px 60px rgba(0,0,0,.4)">${chipTasa(x, c, "rgba(144,193,73,.16)")}<div class="m" style="font-weight:900;font-size:${rateFmt(c, x.cur).length > 9 ? 110 : 128}px;letter-spacing:-.03em;color:var(--green-d);line-height:1.1;margin-top:8px">${rateFmt(c, x.cur)} <span style="font-size:54px;color:var(--grafito)">${c.unit}</span></div><div style="font-weight:600;font-size:30px;color:var(--grafito)">${money(c, e.a)} → ${conv(x, e.a)} ${c.unit}</div></div>
    <div class="abs" style="left:70px;right:70px;top:1500px;text-align:center">${BTN("ENVÍA EN GIROSDELSUR.COM", o.fin || o.alt ? RED : "var(--grafito)")}</div>${aviso(x)}${foot()}`); },

  cierreFoto: (x, o) => { const c = x.cor; return page(1080, 1920, "story", `${fotoCapa(o.foto, o.pos)}
    <div class="abs" style="inset:0;background:linear-gradient(to bottom,rgba(44,54,68,.4) 0%,rgba(44,54,68,0) 22%,rgba(44,54,68,.15) 45%,rgba(30,38,48,.93) 100%)"></div>
    ${logo("white-t", 70, "left:70px;top:84px")}
    <div class="abs" style="right:70px;top:84px;transform:rotate(4deg)">${calendario(o.nDias, o.head, o.label, 240, 110)}</div>
    <div class="abs" style="left:70px;right:70px;top:930px"><div class="m" style="font-weight:800;font-size:84px;line-height:1.06;color:#fff;letter-spacing:-.02em">Hoy enviamos ${hlx(`##hasta las ${o.cierre}##`)}</div>
    <div style="margin-top:32px">${chipTasa(x, c)}</div>
    <div class="m" style="font-weight:900;font-size:140px;letter-spacing:-.03em;color:#fff;margin-top:12px;line-height:1">${rateFmt(c, x.cur)} <span style="font-size:60px;color:${GOLD}">${c.unit}</span></div>
    <div style="margin-top:34px"><div style="font-weight:600;font-size:32px;color:#fff;margin-top:8px">${ejemplo(x, c).txt}</div>
    <div style="margin-top:30px">${BTN("ENVÍA EN GIROSDELSUR.COM")}</div></div>${aviso(x)}${foot()}`); },
};

// ---------- POSTS DE FEED (1080x1350) ----------
const P = {
  foto: (x, o) => { const c = x.cor, e = ejemplo(x, c); return page(1080, 1350, "feed", `${fotoCapa(o.foto, o.pos)}
    <div class="abs" style="inset:0;background:linear-gradient(to bottom,rgba(44,54,68,.3) 0%,rgba(44,54,68,0) 30%,rgba(30,38,48,.92) 100%)"></div>
    ${logo("white-t", 62, "left:64px;top:56px")}
    <div class="abs" style="left:64px;right:64px;top:690px"><div class="m" style="font-weight:800;font-size:74px;line-height:1.06;color:#fff;letter-spacing:-.02em">${hlx(o.titulo)}</div>
    <div style="margin-top:26px">${chipTasa(x, c)}</div>
    <div class="m" style="font-weight:900;font-size:120px;letter-spacing:-.03em;color:#fff;line-height:1.05;margin-top:8px">${rateFmt(c, x.cur)} <span style="font-size:52px;color:${GOLD}">${c.unit}</span></div>
    <div style="font-weight:600;font-size:30px;color:#fff">${e.txt}</div></div>${aviso(x, 84)}${foot()}`); },

  arbol: (x, o) => { const c = x.cor; return page(1080, 1350, "feed", `${bgGreen}${luces(1080)}${copos(12, 1080, 1350)}
    ${logo("white-t", 62, "left:64px;top:110px")}
    <div class="abs" style="right:70px;top:110px">${calendario(o.nDias, o.head, o.label, 230, 110)}</div>
    <div class="m abs" style="left:64px;top:300px;width:640px;font-weight:800;font-size:80px;line-height:1.05;color:#fff;letter-spacing:-.02em">${hlx(o.titulo, "var(--grafito)")}</div>
    <div class="abs" style="right:50px;top:570px;filter:drop-shadow(0 20px 30px rgba(0,0,0,.3))">${arbol(300)}</div>
    <div class="abs" style="left:64px;top:600px"><div>${chipTasa(x, c)}</div><div class="m" style="font-weight:900;font-size:128px;letter-spacing:-.03em;color:#fff;line-height:1.05;margin-top:12px">${rateFmt(c, x.cur)}</div><div class="m" style="font-weight:700;font-size:36px;color:#fff">${c.unit === "Bs" ? "bolívares" : c.unit} por cada ${unit1(c)}</div></div>
    ${tabla(x, c)}${aviso(x, 84)}${foot()}`); },

  regalo: (x, o) => { const c = x.cor; return page(1080, 1350, "feed", `${bgRed}${luces(1080)}${copos(12, 1080, 1350)}
    ${logo("white-t", 62, "left:64px;top:110px")}
    <div class="abs" style="right:70px;top:110px">${calendario(o.nDias, o.head, o.label, 230, 110)}</div>
    <div class="m abs" style="left:64px;top:300px;width:640px;font-weight:800;font-size:80px;line-height:1.05;color:#fff;letter-spacing:-.02em">${hlx(o.titulo)}</div>
    <div class="abs" style="right:40px;top:590px;filter:drop-shadow(0 20px 30px rgba(0,0,0,.3))">${regalo(320)}</div>
    <div class="abs" style="left:64px;top:600px"><div>${chipTasa(x, c)}</div><div class="m" style="font-weight:900;font-size:128px;letter-spacing:-.03em;color:#fff;line-height:1.05;margin-top:12px">${rateFmt(c, x.cur)}</div><div class="m" style="font-weight:700;font-size:36px;color:#fff">${c.unit === "Bs" ? "bolívares" : c.unit} por cada ${unit1(c)}</div></div>
    ${tabla(x, c)}${aviso(x, 84)}${foot()}`); },

  // fin de año (sin calendario de Navidad): copas
  copas: (x, o) => { const c = x.cor; return page(1080, 1350, "feed", `${bgGraf}<div class="abs" style="inset:0;background:radial-gradient(700px 500px at 75% 35%,rgba(242,185,47,.22),transparent 70%)"></div>${copos(18, 1080, 1350).replace(/rgba\(255,255,255,\.5\)/g, "rgba(242,185,47,.6)")}
    ${logo("white-t", 62, "left:64px;top:70px")}
    <div class="m abs" style="left:64px;top:230px;width:640px;font-weight:800;font-size:92px;line-height:1.05;color:#fff;letter-spacing:-.02em">${hlx(o.titulo)}</div>
    <div class="abs" style="right:40px;top:330px;filter:drop-shadow(0 20px 30px rgba(0,0,0,.4))">${copas(330)}</div>
    <div class="abs" style="left:64px;top:600px"><div>${chipTasa(x, c)}</div><div class="m" style="font-weight:900;font-size:128px;letter-spacing:-.03em;color:#fff;line-height:1.05;margin-top:12px">${rateFmt(c, x.cur)}</div><div class="m" style="font-weight:700;font-size:36px;color:#fff">${c.unit === "Bs" ? "bolívares" : c.unit} por cada ${unit1(c)}</div></div>
    ${tabla(x, c)}${aviso(x, 84)}${foot()}`); },
};
function tabla(x, c) {
  return `<div class="abs" style="left:64px;right:64px;top:960px;background:#fff;border-radius:34px;padding:26px 40px;box-shadow:0 20px 50px rgba(0,0,0,.25)">${[50000, 100000].map((a, i) => `<div class="m" style="display:flex;justify-content:space-between;font-weight:700;font-size:38px;padding:12px 0;color:var(--grafito);${i ? "border-top:2px dashed #ddd" : ""}"><span>${f0(a)} CLP</span><span style="color:var(--green-d)">${conv(x, a)} Bs</span></div>`).join("")}</div>`;
}

// saludos sin tasa (24-dic y 31-dic, 12:00)
export const saludo = ({ foto, titulo, texto, pos }) => page(1080, 1350, "feed", `${fotoCapa(foto, pos)}
  <div class="abs" style="inset:0;background:linear-gradient(to bottom,rgba(44,54,68,.35) 0%,rgba(44,54,68,.2) 35%,rgba(30,38,48,.82) 58%,rgba(30,38,48,.95) 100%)"></div>
  ${logo("white-t", 62, "left:64px;top:56px")}
  <div class="abs" style="left:64px;right:64px;top:740px"><div class="m" style="font-weight:800;font-size:96px;line-height:1.05;color:#fff;letter-spacing:-.02em">${hlx(titulo)}</div>
  <div style="font-weight:500;font-size:34px;line-height:1.38;color:#fff;margin-top:26px">${texto}</div>
  <div class="m" style="font-weight:700;font-size:28px;color:var(--green-l);margin-top:28px">— El equipo de Giros del Sur</div></div>${foot()}`);

// ---------- calendario y reglas de temporada ----------
const FOTO_STORY = [
  { foto: "familia_arbol", t: "Diciembre se vive en familia, ##aunque sea a distancia##" },
  { foto: "mama_hija_arbol", t: "Que este año ##nadie falte en la mesa##" },
  { foto: "nina_regalo", t: "La emoción de lo que ##viene de lejos##" },
  { foto: "abrazo_arbol", t: "Ese abrazo ##también se envía##" },
  { foto: "decorando_arbol", t: "Navidad es ##estar cerca##" },
  { foto: "regalos_arbol", t: "Que bajo el árbol ##haya tranquilidad##" },
  { foto: "cena_nochebuena", t: "Para las ##hallacas## de diciembre" },
  { foto: "celular_arbol", t: "Lo mejor de diciembre ##se comparte##" },
];
const FOTO_STORY_FIN = [
  { foto: "abrazo_fuegos", t: "Gracias por este año, ##y por lo que viene##" },
  { foto: "bengalas_ano_nuevo", t: "Cerremos el año ##en familia##" },
  { foto: "brindis", t: "Despedimos el año, ##recibimos uno nuevo##" },
];
const ICONO_STORY = [
  { k: "bola", t: "Esta Navidad, ##que llegue a casa##" },
  { k: "regalo", t: "Un regalo que ##llega a casa##" },
  { k: "arbol", t: "La tasa de ##Navidad##" },
  { k: "bola", t: "Tu Navidad, ##sin distancia##" },
  { k: "regalo", t: "El aguinaldo ##también viaja##" },
  { k: "arbol", t: "Que ##nadie falte## en casa" },
  { k: "bola", t: "Un abrazo ##en cada envío##" },
];
const ICONO_STORY_FIN = [
  { k: "copas", t: "Gracias por este ##año juntos##" },
  { k: "bola", t: "Un 2027 ##más cerca##" },
];

// [tipo, foto, título, primera línea del texto]
export const CALENDARIO = {
  "2026-12-07": ["icono", "arbol", "La tasa de ##Navidad##", "Empieza la semana con la tasa de Navidad 🎄"],
  "2026-12-08": ["foto", "reunidos_arbol", "Que este año ##nadie falte en la mesa##", "Que este año nadie falte en la mesa 🎄"],
  "2026-12-09": ["icono", "regalo", "Un regalo que ##llega a casa##", "El mejor regalo es el que llega a casa 🎁"],
  "2026-12-10": ["foto", "nino_regalo", "La emoción de lo que ##viene de lejos##", "No hay emoción como abrir algo que viene de lejos 🎁"],
  "2026-12-11": ["icono", "arbol", "El aguinaldo ##también viaja##", "El aguinaldo también viaja: que llegue a los tuyos 🎄"],
  "2026-12-12": ["foto", "foto_familia_arbol", "Navidad es ##estar cerca##", "Navidad es estar cerca, aunque haya kilómetros de por medio 💚"],
  "2026-12-14": ["foto", "nina_regalo", "Lo mejor de diciembre ##se comparte##", "Lo mejor de diciembre se comparte 🎁"],
  "2026-12-15": ["icono", "regalo", "Para las ##hallacas## de diciembre", "Para que en la mesa de diciembre no falte nada 🎄"],
  "2026-12-16": ["foto", "abrazo_arbol", "Ese abrazo ##también se envía##", "Ese abrazo también se envía 💚"],
  "2026-12-17": ["icono", "arbol", "Se acerca la ##Nochebuena##", "Se acerca la Nochebuena: ¿ya está todo listo en casa? 🎄"],
  "2026-12-18": ["foto", "regalos_arbol", "Que bajo el árbol ##haya tranquilidad##", "Que bajo el árbol también haya tranquilidad 🎁"],
  "2026-12-19": ["icono", "regalo", "Último sábado ##antes de Navidad##", "Último sábado antes de Navidad 🎄"],
  "2026-12-21": ["icono", "arbol", "Semana de ##Navidad##", "Llegó la semana de Navidad 🎄"],
  "2026-12-22": ["foto", "cena_nochebuena", "Para la cena de ##Nochebuena##", "Para que en la cena de Nochebuena no falte nadie 🎄"],
  "2026-12-23": ["foto", "celular_arbol", "Mañana es ##Nochebuena##", "Mañana es Nochebuena 🎄"],
  "2026-12-26": ["icono", "copas", "Gracias por ##este 2026##", "Gracias por acompañarnos este 2026 💚"],
  "2026-12-28": ["foto", "brindis", "Gracias por este año, ##y por lo que viene##", "Cada envío de este año tuvo detrás a una familia. Gracias por confiar en nosotros 💚"],
  "2026-12-29": ["icono", "copas", "2027, ##te esperamos con ganas##", "Al 2027 lo esperamos con ganas ✨"],
  "2026-12-30": ["foto", "fuegos_artificiales", "Despedimos el año, ##recibimos uno nuevo##", "Despedimos el año y recibimos uno nuevo, más cerca de los que queremos ✨"],
};
const FOTO_POS = { videollamada: "50% 40%", reunidos_arbol: "50% 30%", fuegos_artificiales: "50% 50%", brindis: "50% 40%", nino_regalo: "50% 40%" };

const DIA = 86400000;
const utc = (s) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };
const iso = (u) => new Date(u).toISOString().slice(0, 10);

export const activa = (cfg, date) => !!cfg?.navidad?.activa && date >= cfg.navidad.desde && date <= cfg.navidad.hasta;

// Plan del día. slots = franjas del día (ordenadas por hora). Devuelve qué franjas llevan historia navideña y si hay post de feed en `hour`.
export function plan(date, cfg, slots, closing, weekday) {
  const n = cfg.navidad;
  if (!activa(cfg, date)) return null;
  const closed = new Set(cfg.closedDates ?? []);
  let idx = -1;
  for (let u = utc(n.desde); u <= utc(date); u += DIA) { const d = iso(u); if (new Date(u).getUTCDay() !== 0 && !closed.has(d)) idx++; }
  const fin = date >= "2026-12-26";
  const ordered = [...slots].sort((a, b) => a.hour - b.hour);
  const pos = [0, Math.floor(ordered.length / 2), ordered.length - 1].map((i) => ordered[i]?.hour);
  const conFotos = idx % 2 === 0;
  const kinds = conFotos ? ["foto", "icono", "foto"] : ["icono", "foto", "icono"];
  const tgt = utc(fin ? "2027-01-01" : "2026-12-25"), dias = Math.round((tgt - utc(date)) / DIA);
  const common = { fin, nDias: dias, head: dias === 1 ? "Falta" : "Faltan", label: fin ? (dias === 1 ? "día para el 2027" : "días para el 2027") : (dias === 1 ? "día para Navidad" : "días para Navidad"), cierre: closing ?? (weekday === 6 ? "16:00" : "20:00") };
  const stories = {};
  kinds.forEach((kind, p) => {
    const hour = pos[p];
    if (hour === undefined) return;
    const k = idx * 3 + p;
    if (p === 2) {
      const fp = (fin ? FOTO_STORY_FIN : FOTO_STORY)[k % (fin ? FOTO_STORY_FIN : FOTO_STORY).length];
      stories[hour] = kind === "foto" ? { kind: "cierreFoto", o: { ...common, foto: fp.foto, pos: FOTO_POS[fp.foto] } } : { kind: "cierreIcono", o: { ...common, alt: idx % 2 === 1 } };
    } else if (kind === "foto") {
      const pool = fin ? FOTO_STORY_FIN : FOTO_STORY, fp = pool[k % pool.length];
      stories[hour] = { kind: "foto", o: { ...common, foto: fp.foto, pos: FOTO_POS[fp.foto], titulo: fp.t } };
    } else {
      const pool = fin ? ICONO_STORY_FIN : ICONO_STORY, ip = pool[k % pool.length];
      stories[hour] = { kind: ip.k, o: { ...common, titulo: ip.t } };
    }
  });
  const cal = n.posts === false ? null : CALENDARIO[date];
  let feed = null;
  if (cal) {
    const [tipo, ref, titulo, linea] = cal;
    const hour = cfg.dayOverrides?.[date]?.feedHour ?? (weekday === 6 ? 13 : 15);
    feed = { hour, kind: tipo === "foto" ? "foto" : ref, o: { ...common, titulo, foto: tipo === "foto" ? ref : undefined, pos: FOTO_POS[ref] }, linea };
  }
  return { stories, feed, etiqueta: `${fin ? "fin de año" : "Navidad"} · ${conFotos ? "2 fotos + 1 ícono" : "2 íconos + 1 foto"}` };
}

export const buildNavStory = (kind, x, o) => S[kind](x, o);
export const buildNavFeed = (kind, x, o) => P[kind](x, o);

export function navFeedCaption(x, linea, hoursNote) {
  const c = x.cor, a = 100000;
  return `${linea}

Tasa ${c.label} de las ${x.hh}: ${unit1(c)} = ${rateFmt(c, x.cur)} ${c.unit}. Con ${money(c, a)}, tu familia recibe ${conv(x, a)} ${c.unit} (ejemplo con la tasa de este momento).

La tasa se actualiza automáticamente en tiempo real: la verdadera es la que ves en girosdelsur.com.
${hoursNote}.

Cotiza y envía en girosdelsur.com

#GirosDelSur #Remesas #EnviarDinero #RemesasAVenezuela #EnvíoDeDinero #Chile #Venezuela #Navidad`;
}
