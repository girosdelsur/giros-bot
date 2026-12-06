// navidad_saludos.mjs — posts de saludo sin tasa (24-dic y 31-dic, 12:00) → content/navidad/
import { saludo } from "./navidad.mjs";
import { renderPage, closeBrowser } from "./render.mjs";
const P = [
  { id: "2026-12-24_saludo-nochebuena", foto: "celular_arbol", pos: "50% 40%", titulo: "¡Feliz ##Nochebuena##!", texto: "Para los que celebran lejos y para los que esperan en casa. Gracias por confiarnos lo más importante: tu familia." },
  { id: "2026-12-31_saludo-2027", foto: "fuegos_artificiales", pos: "50% 50%", titulo: "¡Feliz ##2027##!", texto: "Gracias por cada envío de este año: detrás de cada uno había una familia. Al que viene lo esperamos con ganas, y que nos encuentre más cerca de los que queremos." },
];
for (const p of P) { await renderPage(saludo(p), { width: 1080, height: 1350, out: `content/navidad/${p.id}.jpg` }); console.log("ok", p.id); }
await closeBrowser();
