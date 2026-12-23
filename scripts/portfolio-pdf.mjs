// 사이트 내용으로 A4 인쇄용 PDF를 만든다.
// 사용법: next build 후  node scripts/portfolio-pdf.mjs [미리보기 PNG 폴더]
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { projects, email, git } from "../app/projects.ts";
import { services, serviceSlugs } from "../app/operations/services.ts";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "output/pdf/홍성철_포트폴리오.pdf");
const previews = process.argv[2];
const site = "https://portflio-mauve-five.vercel.app";
const home = fs.readFileSync(root + "/.next/server/app/index.html", "utf8");
const section = (id) =>
  home
    .match(new RegExp(`<section id="${id}">(.*?)</section>`, "s"))[1]
    .replace(/<h2>.*?<\/h2>/s, "")
    .replaceAll("<!-- -->", "");
const tagline = home.match(/<aside.*?<p>(.*?)<\/p>/s)[1];
const periods = Object.fromEntries(
  [...home.matchAll(/data-project="(\w+)"[^>]*><span class="period">(.*?)<\/span>/g)].map((m) => [m[1], m[2]]),
);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const tags = (t) =>
  `<div class="tags">${(Array.isArray(t) ? t : t.split(" ")).map((x) => `<span>${esc(Array.isArray(t) ? x : x.replace(/(?<=\w)-(?=\w)/g, " "))}</span>`).join("")}</div>`;
const url = (label, href) =>
  `<div class="url"><b>${label}</b><a href="${href}">${href.replace("https://", "")}</a></div>`;
const pad = (n) => String(n).padStart(2, "0");
const ref = (id) => `<span class="ref" data-ref="${id}"></span>`;

// 블록 하나는 쪽 사이에서 잘리지 않는다. next: 새 쪽에서 시작, keep: 다음 블록과 붙임
const blocks = [];
const add = (html, o = {}) => blocks.push({ html, ...o });

const jobs = ["foods", "cloud", "eai", "youth"];
const sides = ["crawler", "ai", "hair", "bot", "site"];
const logos = { foods: "dongwon", cloud: "dongwon", eai: "dongwon", youth: "1388_CI" };

/* 1쪽: 소개와 경력 요약 */
add(
  `<div class="top"><div><h1>홍성철<i>.</i></h1><div class="job-title">Backend Developer</div><p class="tagline">${tagline}</p></div>
  <div class="contact">${url("이메일", "mailto:" + email).replace(">mailto:", ">")}${url("GitHub", git)}${url("포트폴리오", site)}</div></div>`,
  { next: true, name: "소개", id: "about" },
);
add(`<div class="about">${section("about")}</div>`);
add(
  `<h2 class="mini">경력 요약</h2><div class="company"><img src="/images/logos/metabuild.png"><div><b>메타빌드</b><span>연계·미들웨어 솔루션 / 백엔드 개발자</span></div><time>2024.01 — 현재</time></div>
  <table class="brief">${jobs.map((id) => `<tr><td>${periods[id]}</td><td><a href="#${id}">${projects[id].name}</a><small>${projects[id].role}</small></td><td>${ref(id)}</td></tr>`).join("")}</table>`,
);

/* 2쪽: 성과, 목차, 기술 */
const results = [
  ["약 350개", "SAP·레거시 DB·외부 시스템 연계 어댑터 개발과 테스트", "eai"],
  ["Java 1.7 → 1.8", "동원그룹 EAI를 클라우드로 이관하며 호환성 문제 해결", "cloud"],
  ["21.3 → 7.0GB", "Rust 서버의 메모리 누수를 찾아 운영 서버 사용량 감소", "kkaetery-0"],
  ["503 오류 3,201 → 0건", "저장 상태 조회 경로를 분리한 전후 각 8분 비교", "kkaetery-1"],
  ["32건 → 1회", "동시 요청이 카탈로그 생성 결과를 공유하도록 변경", "score2-0"],
  ["937건 복구", "잘못 분류된 랭킹을 전투 기록으로 판별해 교정", "score2-2"],
];
const toc = [
  ["경력", jobs.map((id) => [id, projects[id].name])],
  ...serviceSlugs.map((s) => [
    "운영 중인 서비스 · " + services[s].title,
    services[s].cases.map((c, i) => [`${s}-${i}`, c.title]),
  ]),
  ["사이드 프로젝트", sides.map((id) => [id, projects[id].name])],
  ["화면 모음", serviceSlugs.map((s) => [s + "-screens", `${services[s].title} 화면 ${services[s].photos.length}장`])],
];
add(
  `<h2>핵심 성과</h2><div class="results">${results.map(([a, b, id]) => `<div><b>${a}</b><p>${b}</p>${ref(id)}</div>`).join("")}</div>`,
  { next: true, name: "핵심 성과와 목차", id: "summary" },
);
add(
  `<h2>목차</h2><div class="toc">${toc.map(([h, rows]) => `<div><h3>${h}</h3>${rows.map(([id, t]) => `<a href="#${id}"><span>${esc(t)}</span><i></i>${ref(id)}</a>`).join("")}</div>`).join("")}</div>`,
);
add(`<h2>기술 스택</h2><div class="skills">${section("skills")}</div>`);

/* 경력·프로젝트 상세 */
function detail(id, label, name) {
  const p = projects[id];
  const job = logos[id];
  const head = job
    ? `<img class="logo" src="/images/logos/${job}.png">`
    : `<img class="art" src="/portfolio/${id}.svg">`;
  add(
    `<div class="head ${job ? "" : "with-art"}"><div><div class="kind">${p.kind}</div><h2>${job ? head : ""}${p.name}</h2><div class="role">${p.role}</div>${tags(p.tech)}</div>${job ? "" : head}</div>
     <p class="intro">${esc(p.intro)}</p><p>${esc(p.overview)}</p>`,
    { id, name, keep: true, project: true, next: !!job || id === "crawler" },
  );
  p.work.forEach((w, i) =>
    add(
      `${i ? "" : `<h3 class="label">${label}</h3>`}<div class="step"><span>${pad(i + 1)}</span><div>${w.period ? `<div class="kind">${w.period}</div>` : ""}<h4>${esc(w.title)}</h4><p>${esc(w.text)}</p></div></div>`,
    ),
  );
  add(
    `<h3 class="label">기술 스택과 역할</h3><table class="stack-table">${p.stack.map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join("")}</table>`,
  );
}
jobs.forEach((id) => {
  detail(id, "담당 업무", "경력");
});

/* 운영 중인 서비스 */
const figure = (p, w, big) => `<figure ${big === false ? "" : `id="${p.src}"`} style="width:${w}mm"><img src="${p.src}"><figcaption>${esc(p.caption)}${big === false ? ` · 크게 보기 ${ref(p.src)}` : ""}</figcaption></figure>`;
function row(photos, height = 999, big = true, total = 178) {
  const ratios = photos.map((p) => p.width / p.height);
  const h = Math.min(height, (total - 5 * (photos.length - 1)) / ratios.reduce((a, b) => a + b));
  return `<div class="row">${photos.map((p, i) => figure(p, h * ratios[i], big)).join("")}</div>`;
}
for (const slug of serviceSlugs) {
  const s = services[slug];
  const name = "운영 중인 서비스 · " + s.title;
  const [pc, phone] = [s.photos[s.cover.desktop], s.photos[s.cover.mobile]];
  add(
    `<div class="service"><div><div class="kind">${s.label}</div><h2 class="big">${s.title}<i>.</i></h2><p>${esc(s.intro)}</p>${tags(s.stack)}</div>
    <div class="cover ${slug}"><div class="pc"><div class="bar">${s.cover.address ?? s.title}</div><img src="${pc.src}"></div><div class="phone"><img src="${phone.src}"></div></div></div>
    <div class="featured"><b>${s.featured}</b><p>${esc(s.description)}</p></div>`,
    { next: true, id: slug, name },
  );
  s.cases.forEach((c, i) => {
    add(
      `<div class="case-head"><div class="kind"><span>${pad(i + 1)} / ${c.category}</span><time>${c.date}</time></div><h3>${esc(c.title)}</h3></div>
      <dl class="case"><dt>문제</dt><dd>${esc(c.issue)}</dd></dl>`,
      { id: `${slug}-${i}`, name, keep: true },
    );
    for (const [k, v] of [["분석", c.analysis], ["해결", c.fix], ["검증", c.result]])
      add(`<dl class="case"><dt>${k}</dt><dd>${esc(v)}</dd></dl>`, { keep: k !== "검증" || !!(c.chart || c.metrics) });
    if (c.chart) {
      const [t, cap, max, rows] = c.chart;
      add(
        `<div class="chart"><h4>${t}</h4><p>${cap}</p>${rows.map(([l, v, x]) => `<div><span>${l}</span><span class="track"><i style="width:${(100 * v) / max}%"></i></span><b>${x}</b></div>`).join("")}</div>`,
      );
    }
    if (c.metrics)
      add(`<div class="metrics">${c.metrics.map(([l, v]) => `<div><span>${l}</span><b>${v}</b></div>`).join("")}</div>`, { keep: !!c.photos });
    if (c.photos) add(row(c.photos.map((n) => s.photos[n]), 999, false));
  });
}

/* 사이드 프로젝트 */
sides.forEach((id) => {
  detail(id, "구현 과정", "사이드 프로젝트");
  if (id === "crawler")
    add(`<h3 class="label">처리 구조</h3><img class="wide" src="/portfolio/pipeline.svg">`);
  if (id === "ai")
    add(
      `<h3 class="label">시연 장면</h3><div class="row frames">${[
        [1.6, "시작 화면"],
        [20.6, "상황에 맞춘 대화"],
        [55.5, "대화 결과 모아보기"],
        [71.4, "항목별 피드백"],
      ].map(([t, c]) => `<figure><canvas data-time="${t}"></canvas><figcaption>${c}</figcaption></figure>`).join("")}</div>`,
    );
  if (id === "hair")
    add(
      `<h3 class="label">현장 사진</h3>${row(
        [
          ["3", "할머리 해커톤 발표", 4032, 3024],
          ["1", "블레이버스 MVP 해커톤 현장 1", 3024, 4032],
          ["2", "블레이버스 MVP 해커톤 현장 2", 4032, 3024],
        ].map(([n, caption, width, height]) => ({ src: `/images/content_2/${n}.png`, caption, width, height })),
      )}`,
    );
  const links = [];
  if (projects[id].url) links.push(["GitHub", projects[id].url]);
  if (id === "ai") links.push(["시연 영상", site + "/images/content_1/aimigo_simul.mp4"]);
  if (id === "hair") links.push(["서비스", "https://harmari-fe.vercel.app"]);
  if (id === "site") links.push(["사이트", site]);
  if (links.length) add(`<h3 class="label">관련 링크</h3><div class="urls">${links.map((l) => url(...l)).join("")}</div>`);
});

/* 화면 모음 */
// [한 줄에 놓을 사진 번호들, 최대 높이(mm)] - A4 한 쪽씩 채우도록 순서를 정함
const layouts = {
  kkaetery: [[[0, 1]], [[15, 16]], [[8]], [[3]], [[4, 5]], [[2]], [[6]], [[7]], [[9, 11]], [[10, 12]], [[13, 14]]],
  score2: [[[0, 15]], [[1]], [[2]], [[3]], [[4]], [[5]], [[6]], [[7], 100], [[14]], [[8]], [[9]], [[10]], [[11]], [[12]], [[13]]],
};
for (const slug of serviceSlugs) {
  const s = services[slug];
  if (layouts[slug].flatMap(([ids]) => ids).sort((a, b) => a - b).join() !== s.photos.map((_, i) => i).join())
    throw new Error(slug + " 화면 배치에 빠지거나 겹친 사진이 있습니다.");
  layouts[slug].forEach(([ids, height = 122], i) =>
    add(
      (i ? "" : `<h2>${s.title} 화면 모음 <small>${s.photos.length}장</small></h2><p class="source">${esc(s.source)}</p>`) +
        row(ids.map((n) => s.photos[n]), height),
      i ? {} : { next: true, id: slug + "-screens", name: "화면 모음 · " + s.title },
    ),
  );
}

const css = `
@font-face{font-family:P;src:url(/portfolio/PretendardVariable.woff2);font-weight:45 920}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font:9.8pt/1.65 P;color:#27314a;letter-spacing:-.018em;word-break:keep-all;overflow-wrap:anywhere;print-color-adjust:exact}
a{color:inherit;text-decoration:none}i{font-style:normal}img{display:block}
.page{width:210mm;height:297mm;padding:15mm 16mm 0;position:relative;overflow:hidden;break-after:page}
.page:last-child{break-after:auto}
.content{height:264mm}
.content>.b{display:flow-root}
.foot{position:absolute;left:16mm;right:16mm;bottom:8mm;display:flex;justify-content:space-between;border-top:.25mm solid #d5dae6;padding-top:2mm;font-size:8pt;color:#5a657d}
h1,h2,h3,h4{color:#14203f;line-height:1.3;letter-spacing:-.04em}
h1{font-size:38pt;font-weight:780;line-height:1.1}h1 i,.big i{color:#214ed7}
h2{font-size:18pt;font-weight:700;margin-bottom:3mm}h2 small{font-size:11pt;color:#5a657d;font-weight:500}
.kind{font-size:8.6pt;font-weight:600;color:#214ed7;letter-spacing:0}
.top{display:flex;justify-content:space-between;align-items:end;border-bottom:.5mm solid #14203f;padding-bottom:5mm;margin-bottom:6mm}
.job-title{font-size:14pt;font-weight:560;color:#14203f;margin-top:1mm}
.tagline{width:92mm;margin-top:2mm;font-size:9.4pt}
.url{display:flex;gap:3mm;font-size:9pt}.url b{width:17mm;flex:none;color:#5a657d;font-weight:560}.url a{overflow-wrap:anywhere}
.about-lead{font-size:14.5pt;font-weight:680;color:#14203f;letter-spacing:-.04em;margin-bottom:2.5mm}.about-lead em{font-style:normal;color:#214ed7}
.about>p+p{margin-top:1.5mm}
.about-steps{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin-top:5mm}
.about-steps li{border:.25mm solid #cfd6e6;border-radius:2.5mm;padding:3.2mm 4mm}.about-steps h3{color:#214ed7;font-size:11pt}.about-steps p{font-size:9.2pt;line-height:1.6;margin-top:.8mm}
h2.mini{font-size:14pt;margin:7mm 0 3mm}
.company{display:flex;align-items:center;gap:3mm;padding-bottom:3mm;border-bottom:.25mm solid #cfd6e6}.company img{width:9mm}.company b{display:block;font-size:12pt;color:#14203f;line-height:1.3}.company span{font-size:9pt;color:#5a657d}.company time{margin-left:auto;font-weight:600}
table{width:100%;border-collapse:collapse}td,th{text-align:left;vertical-align:top;border-bottom:.25mm solid #dfe4ee}
.brief td{padding:2.3mm 0}.brief td:first-child{width:46mm;font-size:9pt;color:#5a657d}.brief td:last-child{text-align:right;width:14mm}.brief a{font-weight:650;color:#14203f;font-size:10.5pt}.brief small{display:block;font-size:8.8pt;color:#5a657d}
.ref{font-size:8.6pt;color:#214ed7;font-weight:600;white-space:nowrap}
.results{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-bottom:6mm}.results>div{border:.25mm solid #cfd6e6;border-top:.8mm solid #214ed7;padding:2.2mm 3.5mm}.results b{font-size:13.5pt;color:#14203f;letter-spacing:-.04em;line-height:1.3}.results p{font-size:8.9pt;line-height:1.5;margin:1mm 0}
.toc{margin-bottom:6mm}.toc>div{display:grid;grid-template-columns:44mm 1fr;border-top:.25mm solid #cfd6e6;padding:1.5mm 0}.toc h3{grid-row:1/20;font-size:9.6pt;letter-spacing:-.02em;padding-top:.5mm;padding-right:4mm}.toc a{grid-column:2;display:flex;align-items:baseline;gap:2mm;font-size:9.4pt;line-height:1.55}.toc i{flex:1;border-bottom:.25mm dotted #a9b3c8}
.tags{display:flex;flex-wrap:wrap;gap:1.4mm}.tags span{border:.25mm solid #b9c6ee;color:#1d43b8;border-radius:1.2mm;padding:.1mm 2mm;font-size:8.4pt;font-weight:560;letter-spacing:0}
.skills .stack{display:flex;align-items:center;padding:1.2mm 0;border-top:.25mm solid #dfe4ee}.skills strong{width:44mm;color:#14203f;font-size:9.6pt}
.project{margin-bottom:1mm}.not-first.project{border-top:.5mm solid #14203f;margin-top:7mm;padding-top:6mm}
.head h2{display:flex;align-items:center;gap:3mm;margin:1mm 0}.logo{width:12mm;height:12mm;object-fit:contain}
.role{font-weight:620;color:#14203f;margin-bottom:2mm}.with-art{display:flex;justify-content:space-between;gap:6mm;align-items:center}.art{width:46mm;border-radius:2mm;flex:none}
.intro{font-weight:560;color:#14203f;margin:3.5mm 0 2mm}
.label{font-size:11.5pt;margin:5mm 0 2mm;padding-bottom:1.3mm;border-bottom:.25mm solid #cfd6e6}
.step{display:grid;grid-template-columns:9mm 1fr;padding:1.4mm 0}.step>span{color:#214ed7;font-weight:650;font-size:9pt;padding-top:.3mm}.step h4{font-size:10.6pt;font-weight:680}.step p{margin-top:.5mm}
.stack-table th{width:68mm;font-weight:620;color:#14203f;padding:1.3mm 3mm 1.3mm 0}.stack-table td{padding:1.3mm 0}
.wide{width:128mm;margin:3mm auto 0;border-radius:2mm}
.row{display:flex;justify-content:center;gap:5mm;margin:2mm 0 3.5mm;align-items:flex-start}figure img,figure canvas{width:100%;height:auto;display:block;border:.2mm solid #cfd6e6;border-radius:1.2mm}figcaption{font-size:8.6pt;color:#46526c;margin-top:1mm;line-height:1.35}
.frames figure{width:31mm}
.service{display:grid;grid-template-columns:1fr 84mm;gap:7mm;align-items:center}.big{font-size:28pt;margin:0 0 2mm}.service .tags{margin-top:3mm}
.cover{position:relative;height:56mm;overflow:hidden;border-radius:3mm}.cover.kkaetery{background:linear-gradient(135deg,#ffb29a,#e4577a)}.cover.score2{background:linear-gradient(135deg,#8fc1ff,#5d63ea)}
.pc{position:absolute;left:5mm;top:5mm;width:68mm;height:51mm;overflow:hidden;background:#0c0f14;border-radius:1.5mm}.pc .bar{height:4.4mm;line-height:4.4mm;padding:0 2mm;background:#262a34;color:#e4e8f0;font-size:5.5pt}.kkaetery .pc img{width:102mm;margin-left:-11mm}.score2 .pc img{width:84mm}
.phone{position:absolute;right:4mm;top:9mm;width:23mm;padding:.8mm;border-radius:2.6mm;background:#171a21;border:.2mm solid #7d8595}.phone img{width:100%;border-radius:2mm}
.featured{margin:5mm 0 2mm;padding:3mm 4mm;border-left:.8mm solid #214ed7;background:#f3f6ff}.featured b{font-size:12.5pt;color:#14203f}
.case-head{margin-top:6mm;padding-top:4mm;border-top:.4mm solid #14203f}.case-head .kind{display:flex;justify-content:space-between}.case-head h3{font-size:14pt;margin:.8mm 0 2mm}
.case{display:grid;grid-template-columns:14mm 1fr;padding:1.2mm 0}.case dt{font-weight:680;color:#214ed7}
.chart{border:.25mm solid #cfd6e6;border-radius:2.5mm;padding:3.5mm 5mm;margin-top:3mm}.chart h4{font-size:10.5pt}.chart p{font-size:8.6pt;color:#5a657d;margin-bottom:1.5mm}.chart>div{display:grid;grid-template-columns:25mm 1fr 18mm;gap:3mm;align-items:center;font-size:9pt}.track{height:3mm;background:#e9edf5}.track i{display:block;height:100%;background:#8495bf}.chart>div:last-child i{background:#214ed7}.chart>div b{text-align:right}
.metrics{display:grid;grid-template-columns:repeat(3,1fr);border:.25mm solid #cfd6e6;border-radius:2.5mm;margin:3mm 0;padding:2.5mm 0;text-align:center}.metrics span{display:block;font-size:8.8pt;color:#5a657d}.metrics b{font-size:14pt;color:#214ed7;line-height:1.35}.metrics div+div{border-left:.25mm solid #cfd6e6}
.content>.b:first-child>.label:first-child{margin-top:0}.content>.b:first-child>.case-head{margin-top:0;padding-top:0;border-top:0}
.source{margin-bottom:2mm;font-size:9pt}
`;

// 브라우저 안에서 실행: 그림 준비 → 쪽 나누기 → 쪽 번호 채우기
async function layout(blocks) {
  const src = document.querySelector("#src");
  const video = document.createElement("video");
  Object.assign(video, { muted: true, preload: "auto", src: "/images/content_1/aimigo_simul.mp4" });
  await new Promise((r, j) => ((video.onloadeddata = r), (video.onerror = j)));
  src.innerHTML = blocks.map((b, i) => `<div class="b ${b.project ? "project" : ""}" ${b.id ? `id="${b.id}"` : ""} data-i="${i}">${b.html}</div>`).join("");
  for (const c of src.querySelectorAll("canvas")) {
    video.currentTime = +c.dataset.time;
    await new Promise((r) => (video.onseeked = r));
    c.width = 540; c.height = 1167;
    c.getContext("2d").drawImage(video, 0, 0, 540, 1167);
    const img = new Image(); img.src = c.toDataURL("image/jpeg", 0.9); c.replaceWith(img);
  }
  for (const img of src.querySelectorAll('img[src*="content_2"]')) {
    await img.decode();
    const c = document.createElement("canvas"), k = 1100 / img.naturalWidth;
    c.width = 1100; c.height = img.naturalHeight * k;
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    img.src = c.toDataURL("image/jpeg", 0.86);
  }
  await document.fonts.load("16px P"); await document.fonts.ready;
  await Promise.all([...document.images].map((i) => i.decode()));
  const pages = [], names = [], where = {}, fills = [];
  let content, name = "";
  const open = () => {
    const p = document.createElement("div"); p.className = "page";
    p.innerHTML = '<div class="content"></div><div class="foot"></div>';
    document.body.append(p); pages.push(p); content = p.firstChild; names.push(name);
  };
  const bottom = () => content.lastChild ? content.lastChild.getBoundingClientRect().bottom - content.getBoundingClientRect().top : 0;
  const els = [...src.children], limit = 264 * 96 / 25.4;
  for (let i = 0; i < els.length; ) {
    let j = i; while (blocks[j].keep && j + 1 < els.length) j++;
    const group = els.slice(i, j + 1), first = blocks[i];
    if (first.name) name = first.name;
    if (first.next || !content) open();
    if (content.childNodes.length && first.project) group[0].classList.add("not-first");
    content.append(...group);
    if (bottom() > limit + 1 && content.childNodes.length > group.length) {
      group[0].classList.remove("not-first");
      open(); content.append(...group);
    }
    if (bottom() > limit + 1) throw new Error("한 쪽을 넘는 묶음: " + group[0].innerText.slice(0, 60));
    if (content.childNodes.length === group.length) names[names.length - 1] = name;
    group.forEach((g) => { if (g.id) where[g.id] = pages.length; });
    i = j + 1;
  }
  src.remove();
  pages.forEach((p, i) => p.querySelectorAll("figure[id]").forEach((f) => (where[f.id] ??= i + 1)));
  pages.forEach((p, i) => {
    p.lastChild.innerHTML = `<span>홍성철 포트폴리오</span><span>${names[i]}</span><span>${i + 1} / ${pages.length}</span>`;
    const c = p.firstChild; fills.push(Math.round((c.lastChild.getBoundingClientRect().bottom - c.getBoundingClientRect().top) / limit * 100));
  });
  document.querySelectorAll("[data-ref]").forEach((r) => {
    if (!where[r.dataset.ref]) throw new Error("목차 대상 없음: " + r.dataset.ref);
    r.textContent = where[r.dataset.ref] + "쪽";
  });
  return { pages: pages.length, fills, overflow: [...document.querySelectorAll(".content *")].filter((e) => e.scrollWidth > e.clientWidth + 2 && e.clientWidth && !e.closest(".cover")).length, text: document.body.innerText };
}

const types = { ".svg": "image/svg+xml", ".png": "image/png", ".mp4": "video/mp4", ".woff2": "font/woff2" };
const server = http.createServer((q, s) => {
  const p = decodeURIComponent(q.url);
  if (p === "/") return s.setHeader("Content-Type", "text/html; charset=utf-8"), s.end(`<!DOCTYPE html><html lang="ko"><title>홍성철 포트폴리오</title><style>${css}</style><body><div id="src"></div></body></html>`);
  const f = path.join(root, "public", p);
  if (!f.startsWith(path.join(root, "public")) || !fs.existsSync(f)) return (s.statusCode = 404), s.end();
  const data = fs.readFileSync(f), range = q.headers.range?.match(/bytes=(\d+)-(\d*)/);
  s.setHeader("Content-Type", types[path.extname(f)] ?? "application/octet-stream");
  s.setHeader("Accept-Ranges", "bytes");
  if (!range) return s.end(data);
  const a = +range[1], b = range[2] ? +range[2] : data.length - 1;
  s.writeHead(206, { "Content-Range": `bytes ${a}-${b}/${data.length}` }); s.end(data.subarray(a, b + 1));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-pdf-"));
const chrome = spawn(process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profile, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const timer = setTimeout(() => { console.error("시간 초과"); chrome.kill(); process.exit(1); }, 90000);
try {
  const port = await new Promise((r) => chrome.stderr.on("data", (d) => { const m = String(d).match(/127\.0\.0\.1:(\d+)/); if (m) r(m[1]); }));
  let target; while (!(target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"))) await new Promise((r) => setTimeout(r, 100));
  const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let n = 0; const wait = new Map(); let loaded; const load = new Promise((r) => (loaded = r));
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) wait.get(m.id)(m); else if (m.method === "Page.loadEventFired") loaded(); };
  const cmd = (method, params = {}) => new Promise((r, j) => { wait.set(++n, (m) => (m.error ? j(new Error(m.error.message)) : r(m.result))); ws.send(JSON.stringify({ id: n, method, params })); });
  await cmd("Page.enable");
  await cmd("Emulation.setDeviceMetricsOverride", { width: 794, height: 1123, deviceScaleFactor: 1, mobile: false });
  await cmd("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/` }); await load;
  const r = await cmd("Runtime.evaluate", { expression: `(${layout})(${JSON.stringify(blocks)})`, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? "layout");
  const { text, ...info } = r.result.value; console.log(JSON.stringify(info));
  const pdf = await cmd("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, generateTaggedPDF: true, generateDocumentOutline: true });
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(pdf.data, "base64"));
  console.log(out, (fs.statSync(out).size / 1e6).toFixed(1) + "MB");
  if (previews) {
    fs.mkdirSync(previews, { recursive: true }); fs.writeFileSync(previews + "/text.txt", text);
    const h = 297 * 96 / 25.4, w = 210 * 96 / 25.4;
    for (let i = 0; i < info.pages; i += 4) {
      const { data } = await cmd("Page.captureScreenshot", { captureBeyondViewport: true, clip: { x: 0, y: i * h, width: w, height: h * Math.min(4, info.pages - i), scale: 1 } });
      fs.writeFileSync(`${previews}/s${pad(i / 4)}.png`, Buffer.from(data, "base64"));
    }
  }
} finally { clearTimeout(timer); chrome.kill(); server.close(); }
process.exit();
