// navidad_preview.mjs — renderiza TODA la temporada (historias + feed) a preview/navidad/ con la tasa real. No publica nada.
// Uso: node src/navidad_preview.mjs [AAAA-MM-DD]  (sin fecha = todos los días)
import fs from "node:fs";
import { getSeries } from "./data.mjs";
import { CORRIDORS } from "./templates.mjs";
import { hoursNote } from "./info.mjs";
import { plan, buildNavStory, buildNavFeed, navFeedCaption } from "./navidad.mjs";
import { renderPage, closeBrowser } from "./render.mjs";
const cfg = JSON.parse(fs.readFileSync("config.json", "utf8"));
const only = process.argv[2];
const ser = {};
const X = async (code) => { const cor = CORRIDORS[code]; ser[code] ??= await getSeries(cor.from, cor.to); return { ...ser[code], cor }; };
const days = []; for (let u = Date.UTC(2026, 11, 7); u <= Date.UTC(2026, 11, 31); u += 86400000) days.push(new Date(u).toISOString().slice(0, 10));
const caps = [];
for (const date of days) {
  if (only && date !== only) continue;
  const wd = new Date(date + "T12:00:00Z").getUTCDay();
  if ((cfg.closedDates ?? []).includes(date) || wd === 0) continue;
  const ov = cfg.dayOverrides?.[date] ?? {};
  const slots = ov.slots ?? cfg.slots.filter((s) => s.days.includes(wd));
  const pl = plan(date, cfg, slots, ov.closing, wd);
  for (const [h, st] of Object.entries(pl.stories)) {
    const sl = slots.find((s) => s.hour === +h);
    await renderPage(buildNavStory(st.kind, await X(sl.corridor), st.o), { width: 1080, height: 1920, out: `preview/navidad/${date}_${String(h).padStart(2, "0")}_story_${st.kind}.jpg` });
  }
  if (pl.feed) {
    const x = await X("BS");
    await renderPage(buildNavFeed(pl.feed.kind, x, pl.feed.o), { width: 1080, height: 1350, out: `preview/navidad/${date}_${pl.feed.hour}_feed_${pl.feed.kind}.jpg` });
    caps.push(`${date}\n${navFeedCaption(x, pl.feed.linea, hoursNote(wd, pl.feed.hour, ov.closing))}\n`);
  }
  console.log("ok", date, pl.etiqueta, Object.keys(pl.stories).join(","), pl.feed ? "feed@" + pl.feed.hour : "");
}
fs.writeFileSync("preview/navidad/captions.txt", caps.join("\n----\n"));
await closeBrowser();
