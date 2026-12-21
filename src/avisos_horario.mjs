// avisos_horario.mjs — campaña de aviso de horario de fin de año (21 al 31 de diciembre 2026).
// Horario: 24 y 31 hasta las 18:00 · 25 y 1 cerrado · 26 y 2 horario normal (sábado 08:30–16:00).
// Uso: node src/avisos_horario.mjs [carpeta]   (por defecto preview/horarios)
import fs from "node:fs";
import { H } from "./templates.mjs";
import { renderPage, closeBrowser } from "./render.mjs";
const { logo, cta, hl, orb, bgGreen, bgCream, bgGraf, photo } = H;

const page = (w, h, cls, inner) => `<!doctype html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=${w},height=${h}"><link rel="stylesheet" href="kit.css"></head><body class="${cls}"><div id="root">${inner}</div></body></html>`;
const foot = (color) => `<div class="m abs" style="left:80px;right:80px;bottom:38px;display:flex;justify-content:space-between;font-weight:700;font-size:25px;color:${color}"><span>@girosdelsur</span><span>girosdelsur.com</span></div>`;

// Los días, tal como se muestran en las filas
const D = {
  24: ["JUE", "24", "Nochebuena", "Hasta las 18:00", "corto"],
  25: ["VIE", "25", "Navidad", "Cerrado", "cerrado"],
  26: ["SÁB", "26", "Horario normal", "08:30 a 16:00", "normal"],
  31: ["JUE", "31", "Fin de año", "Hasta las 18:00", "corto"],
  1: ["VIE", "1", "Año Nuevo", "Cerrado", "cerrado"],
  2: ["SÁB", "2", "Horario normal", "08:30 a 16:00", "normal"],
};
const NAV = [24, 25, 26], ANO = [31, 1, 2];

function rows(days, { h = 172, hoy } = {}) {
  return days.map((k) => {
    const [dow, num, nombre, hora, tipo] = D[k];
    const chip = { corto: ["var(--green)", "#fff"], cerrado: ["var(--grafito)", "#fff"], normal: ["#fff", "var(--grafito)"] }[tipo];
    return `<div style="display:flex;align-items:center;gap:30px;height:${h}px;margin-bottom:18px;background:#fff;border-radius:34px;padding:0 34px 0 22px;box-shadow:0 14px 34px rgba(44,54,68,.14);${k === hoy ? "outline:8px solid var(--green);" : ""}">
      <div class="m" style="width:${h - 44}px;height:${h - 44}px;border-radius:26px;background:${chip[0]};color:${chip[1]};${tipo === "normal" ? "border:5px solid var(--green);box-sizing:border-box;" : ""}display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1">
        <span style="font-weight:700;font-size:25px;letter-spacing:.08em">${dow}</span><span style="font-weight:900;font-size:${h * 0.34}px;margin-top:6px">${num}</span></div>
      <div style="flex:1;min-width:0">
        <div style="font-weight:600;font-size:30px;color:var(--gray)">${k === hoy ? "Hoy · " : ""}${nombre}</div>
        <div class="m" style="font-weight:800;font-size:50px;line-height:1.1;color:${tipo === "cerrado" ? "var(--grafito)" : "var(--green-d)"};white-space:nowrap">${hora}</div>
      </div></div>`;
  }).join("");
}

const titulo = (t, size, color, acc) => `<div class="m" style="font-weight:800;font-size:${size}px;line-height:1.06;letter-spacing:-.02em;color:${color}">${hl(t, acc)}</div>`;

// 1) Lista de fechas (crema)
function lista(p, story) {
  const [w, h] = story ? [1080, 1920] : [1080, 1350];
  const seis = p.dias.length > 3;
  return page(w, h, story ? "story" : "feed", `${bgCream}
  ${orb("right:-240px;top:-200px;width:700px;height:700px;background:rgba(144,193,73,.18)")}
  ${logo("color", story ? 68 : 58, `left:80px;top:${story ? 110 : 56}px`)}
  <div class="abs" style="left:80px;right:80px;top:${story ? 300 : 170}px">${titulo(p.titulo, story ? 94 : seis ? 66 : 82, "var(--grafito)", "var(--green-d)")}
    ${p.sub ? `<div style="font-weight:500;font-size:${story ? 40 : 32}px;line-height:1.3;color:var(--grafito);margin-top:18px">${p.sub}</div>` : ""}</div>
  <div class="abs" style="left:64px;right:64px;top:${story ? 700 : seis ? 410 : 530}px">${rows(p.dias, { h: story ? (seis ? 150 : 215) : seis ? 126 : 176, hoy: p.hoy })}</div>
  <div class="abs" style="left:80px;right:80px;${story ? "bottom:190px" : "bottom:100px"};text-align:center">${seis && !story ? "" : cta("GIROSDELSUR.COM", "var(--grafito)")}</div>
  ${foot("var(--gray)")}`);
}

// 2) La hora en grande (verde) con foto redonda
function hora(p, story) {
  const [w, h] = story ? [1080, 1920] : [1080, 1350];
  return page(w, h, story ? "story" : "feed", `${bgGreen}
  ${orb("left:-280px;bottom:120px;width:720px;height:720px;background:rgba(255,255,255,.13)")}
  ${logo("white-t", story ? 68 : 58, `left:80px;top:${story ? 110 : 56}px`)}
  <div class="abs" style="right:64px;top:${story ? 230 : 130}px;width:${story ? 420 : 340}px;height:${story ? 420 : 340}px;border-radius:50%;overflow:hidden;border:12px solid #fff;box-shadow:0 22px 56px rgba(44,54,68,.35)">${photo(p, "left:0;top:0;width:100%;height:100%")}</div>
  <div class="abs" style="left:80px;right:80px;top:${story ? 730 : 520}px">
    ${titulo(p.titulo, story ? 80 : 64, "#fff", "var(--grafito)")}
    <div class="m" style="font-weight:900;font-size:${story ? 310 : 290}px;line-height:1;letter-spacing:-.05em;color:var(--grafito);margin-top:26px;white-space:nowrap">${p.grande}</div>
    <div style="font-weight:600;font-size:${story ? 46 : 38}px;line-height:1.3;color:#fff;margin-top:22px">${p.texto}</div>
  </div>
  <div class="abs" style="left:80px;bottom:${story ? 230 : 110}px">${cta("GIROSDELSUR.COM", "#fff", "var(--grafito)")}</div>
  ${foot("rgba(255,255,255,.9)")}`);
}

// 3) Foto arriba + tarjeta
function foto(p, story) {
  const [w, h] = story ? [1080, 1920] : [1080, 1350];
  const alto = story ? 1050 : 720;
  return page(w, h, story ? "story" : "feed", `${bgGraf}
  <div class="abs" style="left:0;top:0;width:1080px;height:${alto}px;overflow:hidden">${photo(p, "left:0;top:0;width:100%;height:100%")}
    <div class="abs" style="left:0;top:0;width:100%;height:260px;background:linear-gradient(rgba(30,38,50,.7),transparent)"></div></div>
  ${logo("white-t", story ? 68 : 58, `left:80px;top:${story ? 110 : 52}px`)}
  <div class="abs" style="left:48px;right:48px;top:${alto - 100}px;background:var(--cream);border-radius:52px;padding:${story ? "54px 52px" : "38px 46px"};box-shadow:0 24px 60px rgba(0,0,0,.4)">
    ${titulo(p.titulo, story ? 80 : 62, "var(--grafito)", "var(--green-d)")}
    <div style="font-weight:600;font-size:${story ? 42 : 33}px;line-height:1.34;color:var(--grafito);margin-top:20px">${p.texto}</div>
  </div>
  <div class="abs" style="left:80px;right:80px;bottom:${story ? 200 : 92}px;text-align:center">${cta("GIROSDELSUR.COM", "var(--green)")}</div>
  ${foot("rgba(255,255,255,.85)")}`);
}

const LAYOUT = { lista, hora, foto };
const TAGS = "#GirosDelSur #Remesas #EnviarDinero #Chile #Venezuela";
const RES_NAV = "Jueves 24: hasta las 18:00\nViernes 25: cerrado\nSábado 26: horario normal, de 08:30 a 16:00";
const RES_ANO = "Jueves 31: hasta las 18:00\nViernes 1: cerrado\nSábado 2: horario normal, de 08:30 a 16:00";
const cap = (gancho, cuerpo) => `${gancho}\n\n${cuerpo}\n\nCotiza y envía en girosdelsur.com\n\n${TAGS}`;

// ── Post especial de cada día ────────────────────────────────────────────────
export const POSTS = [
  { fecha: "2026-12-21", hora: "18:00", tipo: "lista", titulo: "Horarios de **fin de año**", dias: [...NAV, ...ANO],
    caption: cap("Guarda estas fechas antes de planificar tu envío 📌", `${RES_NAV}\n\n${RES_ANO}`) },
  { fecha: "2026-12-22", hora: "12:30", tipo: "hora", photo: "navidad/cena_nochebuena", titulo: "El jueves 24 atendemos hasta las", grande: "18:00", texto: "Si quieres que llegue para Nochebuena, no lo dejes para última hora.",
    caption: cap("Quedan pocos días para que tu envío acompañe la cena 🎄", `${RES_NAV}`) },
  { fecha: "2026-12-23", hora: "12:30", tipo: "foto", photo: "navidad/mama_hija_arbol", titulo: "Mañana cerramos **a las 18:00**", texto: "Si puedes dejar tu envío hecho hoy, mejor: hoy atendemos hasta las 20:00.",
    caption: cap("Mañana es Nochebuena y el horario es más corto ⏰", `Hoy miércoles 23 atendemos hasta las 20:00.\n${RES_NAV}`) },
  { fecha: "2026-12-24", hora: "10:00", tipo: "hora", photo: "navidad/abrazo_arbol", titulo: "Hoy atendemos hasta las", grande: "18:00", texto: "Mañana 25 no operamos. Volvemos el sábado 26.",
    caption: cap("Hoy cerramos antes: hasta las 18:00 🎄", `Mañana viernes 25 no operamos. El sábado 26 volvemos en horario normal, de 08:30 a 16:00.`) },
  { fecha: "2026-12-26", hora: "12:30", tipo: "foto", photo: "w_sonrisa-celular", titulo: "Ya volvimos: **horario normal**", texto: "Hoy sábado 26, de 08:30 a 16:00.",
    caption: cap("Ya estamos de vuelta 💚", `Hoy sábado 26 atendemos en horario normal, de 08:30 a 16:00.\n\nY anota lo que viene:\n${RES_ANO}`) },
  { fecha: "2026-12-27", hora: "12:30", tipo: "lista", titulo: "Lo que queda **del año**", sub: "Lunes a miércoles atendemos normal, de 08:30 a 20:00.", dias: ANO,
    caption: cap("Última semana del año: así vamos a atender 🗓️", `Lunes 28 a miércoles 30: de 08:30 a 20:00\n${RES_ANO}`) },
  { fecha: "2026-12-28", hora: "12:30", tipo: "foto", photo: "navidad/videollamada", titulo: "Que tu envío llegue **antes del abrazo**", texto: "El jueves 31 atendemos hasta las 18:00.",
    caption: cap("La videollamada de las 12 se disfruta más sin pendientes 📱", `${RES_ANO}`) },
  { fecha: "2026-12-29", hora: "12:30", tipo: "hora", photo: "navidad/brindis", titulo: "El jueves 31 atendemos hasta las", grande: "18:00", texto: "El 1 de enero no operamos.",
    caption: cap("Antes del brindis, deja tu envío listo 🥂", `${RES_ANO}`) },
  { fecha: "2026-12-30", hora: "12:30", tipo: "foto", photo: "w_sorpresa-luces", titulo: "Mañana cerramos **a las 18:00**", texto: "Hoy todavía atendemos hasta las 20:00.",
    caption: cap("Último día con horario completo del 2026 ⏰", `Hoy miércoles 30 atendemos hasta las 20:00.\n${RES_ANO}`) },
  { fecha: "2026-12-31", hora: "10:00", tipo: "hora", photo: "navidad/abrazo_fuegos", titulo: "Último envío del año: hoy hasta las", grande: "18:00", texto: "Mañana no operamos. Volvemos el sábado 2.",
    caption: cap("Hoy cerramos el año a las 18:00 🎆", `Mañana viernes 1 de enero no operamos. El sábado 2 volvemos en horario normal, de 08:30 a 16:00.`) },
];

// ── Historias: varias veces al día, alternando los tres diseños ──────────────
const L = (titulo, dias, extra = {}) => ({ tipo: "lista", titulo, dias, ...extra });
const Hh = (titulo, photo, texto) => ({ tipo: "hora", titulo, photo, grande: "18:00", texto });
const F = (titulo, photo, texto) => ({ tipo: "foto", titulo, photo, texto });
const semana = (fecha, dias, dia, foto1, foto2, horas = ["10:30", "13:30", "17:30"]) => {
  const nav = dias === NAV, n = nav ? 24 : 31;
  return [
    L(nav ? "Horarios de **Navidad**" : "Horarios de **Año Nuevo**", dias),
    Hh(`El jueves ${n} atendemos hasta las`, foto1, nav ? "El 25 no operamos." : "El 1 de enero no operamos."),
    F("Envía **con tiempo**", foto2, `${dia}. El jueves ${n} cerramos a las 18:00.`),
  ].map((s, i) => ({ fecha, hora: horas[i], ...s }));
};
export const STORIES = [
  ...semana("2026-12-21", NAV, "Faltan 3 días para Nochebuena", "navidad/regalos_arbol", "navidad/decorando_arbol").slice(1),
  ...semana("2026-12-22", NAV, "Faltan 2 días para Nochebuena", "navidad/nina_regalo", "navidad/reunidos_arbol"),
  ...semana("2026-12-23", NAV, "Mañana es Nochebuena", "navidad/familia_arbol", "navidad/nino_regalo"),
  ...[["10:30", L("Hoy cerramos **a las 18:00**", NAV, { hoy: 24 })], ["14:00", Hh("Hoy atendemos hasta las", "navidad/cena_nochebuena", "Quedan pocas horas para enviar antes de Nochebuena.")], ["16:30", F("Últimas horas: **hasta las 18:00**", "navidad/foto_familia_arbol", "Mañana 25 no operamos.")]].map(([hora, s]) => ({ fecha: "2026-12-24", hora, ...s })),
  { fecha: "2026-12-25", hora: "17:00", ...F("Mañana **volvemos**", "navidad/reunidos_arbol", "Sábado 26, horario normal de 08:30 a 16:00.") },
  ...[["10:30", L("Hoy, **horario normal**", [26, 31, 1], { hoy: 26 })], ["12:30", F("Hoy atendemos **hasta las 16:00**", "w_verde-celular", "Sábado en horario normal, desde las 08:30.")], ["14:30", L("Anota lo de **Año Nuevo**", ANO)]].map(([hora, s]) => ({ fecha: "2026-12-26", hora, ...s })),
  { fecha: "2026-12-27", hora: "11:00", ...Hh("El jueves 31 atendemos hasta las", "navidad/fuegos_artificiales", "El 1 de enero no operamos.") },
  { fecha: "2026-12-27", hora: "17:00", ...F("Mañana abrimos **como siempre**", "m_gris-celular", "Lunes 28, de 08:30 a 20:00.") },
  ...semana("2026-12-28", ANO, "Semana de Año Nuevo", "navidad/bengalas_ano_nuevo", "w_risa-luces"),
  ...semana("2026-12-29", ANO, "Faltan 2 días para el 31", "navidad/abrazo_fuegos", "m_sonrisa-rojo"),
  ...semana("2026-12-30", ANO, "Mañana es fin de año", "navidad/brindis", "w_sorpresa-luces"),
  ...[["10:30", L("Hoy cerramos **a las 18:00**", ANO, { hoy: 31 })], ["14:00", Hh("Hoy atendemos hasta las", "navidad/brindis", "Quedan pocas horas para enviar este año.")], ["16:30", F("Últimas horas del año: **hasta las 18:00**", "navidad/abrazo_fuegos", "Mañana 1 de enero no operamos.")]].map(([hora, s]) => ({ fecha: "2026-12-31", hora, ...s })),
];

if (process.argv[1]?.endsWith("avisos_horario.mjs")) {
  const dir = process.argv[2] ?? "preview/horarios";
  for (const [lista_, clase] of [[POSTS, "post"], [STORIES, "story"]]) {
    for (const p of lista_) {
      const s = clase === "story";
      p.file = `${dir}/${p.fecha}_${p.hora.replace(":", "")}_${clase}.jpg`;
      await renderPage(LAYOUT[p.tipo](p, s), { width: 1080, height: s ? 1920 : 1350, out: p.file });
    }
  }
  await closeBrowser();
  fs.writeFileSync(`${dir}/plan.json`, JSON.stringify({ posts: POSTS, stories: STORIES }, null, 1));
  console.log(POSTS.length, "posts y", STORIES.length, "historias en", dir);
}
