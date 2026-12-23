// Builds ../../vardiya-takip.html from template.html + copy.json (EN / ES / TR).
//   node _src/vardiya-takip/build.mjs               -> writes vardiya-takip.html in the repo root
//   node _src/vardiya-takip/build.mjs out.html      -> writes somewhere else (to compare first)
// No dependencies. Edit the words in copy.json, the layout / CSS / motion in template.html, then rebuild.
import fs from "node:fs";
import path from "node:path";

const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const ROOT = path.join(HERE, "..", "..");
const OUT = process.argv[2] || path.join(ROOT, "vardiya-takip.html");

const D = JSON.parse(fs.readFileSync(path.join(HERE, "copy.json"), "utf8"));

// the punch card: 10 days, "·  ·  ·" and the month totals follow in the template
const R = [
  ["01", "g", "07:00", "15:30"], ["02", "g", "07:00", "17:30", "+2"], ["03", "n", "23:00", "07:30"], ["04", "n", "23:00", "08:30", "+1"],
  ["05", "off"], ["06", "off"], ["07", "g", "07:00", "15:30"], ["08", "g", "07:00", "15:30"], ["09", "sick"], ["10", "n", "23:00", "07:30"],
];
const cardRows = R.map(([n, k, a, b, ot], i) => {
  const open = `        <div class="prow" style="--i:${i}"><b>${n}</b>`;
  if (k === "off") return `${open}<span class="off" style="grid-column:2/4" data-i18n="card.off">${D["card.off"].en}</span><span></span></div>`;
  if (k === "sick") return `${open}<span style="grid-column:2/4"><i class="st x" data-i18n="card.sick">${D["card.sick"].en}</i></span><span></span></div>`;
  const c = k === "n" ? "st n" : "st";
  return `${open}<span><i class="${c}">${a}</i></span><span><i class="${c}">${b}</i></span><span>${ot ? `<i class="st o">${ot}</i>` : ""}</span></div>`;
}).join("\n");

// footer icons (same set as the rest of the site); X / LinkedIn stay non-clickable until the accounts exist
const open = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
const IC = {
  ig: open + '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor"/></svg>',
  mail: open + '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4.5 8l7.5 5.5L19.5 8"/></svg>',
  yt: open + '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor"/></svg>',
  fb: open + '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M16 7.5h-1.6A2.4 2.4 0 0 0 12 9.9V21M9 13h6.5"/></svg>',
  x: open + '<path d="M4 4h4.2L20 20h-4.2z"/><path d="M19.5 4l-6.6 7.3M4.5 20l6.6-7.3"/></svg>',
  li: open + '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16M8 7.8v.01M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.4-2.6s2.1 1 2.1 2.5V16"/></svg>',
};
const social = [
  `      <a href="https://www.instagram.com/studio.robu/" target="_blank" rel="noopener noreferrer" aria-label="Instagram @studio.robu" title="@studio.robu">${IC.ig}</a>`,
  `      <a href="https://www.youtube.com/@StudioRobu" target="_blank" rel="noopener noreferrer" aria-label="YouTube @StudioRobu" title="YouTube">${IC.yt}</a>`,
  `      <a href="https://www.facebook.com/profile.php?id=61593484752604" target="_blank" rel="noopener noreferrer" aria-label="Facebook Robu Studio - Mobile Apps" title="Facebook">${IC.fb}</a>`,
  `      <span role="img" aria-label="X" title="X">${IC.x}</span>`,
  `      <span role="img" aria-label="LinkedIn" title="LinkedIn">${IC.li}</span>`,
  `      <a href="mailto:hello@robu.studio" aria-label="hello@robu.studio" title="hello@robu.studio">${IC.mail}</a>`,
].join("\n");

let html = fs.readFileSync(path.join(HERE, "template.html"), "utf8");
html = html.replace("{{FONT}}", () => fs.readFileSync(path.join(ROOT, "_src", "shared", "noot-font.css"), "utf8"));
html = html.replace("{{CARDROWS}}", () => cardRows).replace("{{SOCIAL}}", () => social);
html = html.replace(/\{\{([a-zA-Z0-9_.]+)\}\}/g, (m, k) => {
  if (k === "DICT") return m;
  if (!D[k]) throw new Error("missing copy: " + k);
  return D[k].en;
});
html = html.replace("{{DICT}}", () => JSON.stringify(D));
for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) if (!D[m[1]]) throw new Error("unknown data-i18n key " + m[1]);
fs.writeFileSync(OUT, html);
console.log("built", OUT, Math.round(html.length / 1024) + " KB");
