import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(path, "http://localhost"), {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the resume builder shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /資料驅動履歷工具/);
  assert.match(html, /Flutter App \/ REST 後端 \/ 技術主導工程師/);
  assert.match(html, /idempotency、防重複扣款、配發確認、退款\/補發/);
  assert.match(html, /凡立橙股份有限公司/);
  const guideLink = /href="(https:\/\/1drv\.ms\/b\/[^"]+)"[^>]*>ECO-Buddy 手機遊戲與營運後台導覽（PDF）<\/a>/;
  const job = html.match(/<section class="job">[^]*?凡立橙股份有限公司[^]*?<\/section>/)?.[0];
  const card = html.match(/<section class="portfolio-card" id="ecoco-app">[^]*?<\/section>/)?.[0];
  const href = job?.match(guideLink)?.[1];
  assert.ok(href, "the employer experience must link directly to the PDF");
  assert.equal(card?.match(guideLink)?.[1], href, "the ECO-Buddy card must link to the same guide");
  assert.match(html, /銳宇能源股份有限公司/);
  assert.match(html, /哈瑪星科技股份有限公司/);
  assert.match(html, /圓展科技股份有限公司/);
  assert.match(html, /高琪系統整合有限公司/);
  assert.match(html, /成功大學資訊工程系/);
  assert.match(html, /華碩電腦股份有限公司/);
  assert.match(html, /芯鼎科技股份有限公司/);
  assert.match(html, /作品集佐證|精選作品/);
  assert.match(html, /Bitbucket Pipeline CI\/CD/);
  assert.match(html, /Android 充電流程與推播通知 Demo/);
  assert.match(html, /登入與註冊流程 Demo/);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site/i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

function resumeArticle(html) {
  const article = html.match(/<article\b[^>]*>[\s\S]*?<\/article>/)?.[0];
  assert.ok(article);
  return article;
}

function jobCompanies(article) {
  return new Set(Array.from(
    article.matchAll(/<section class="job"[^>]*>[\s\S]*?<h4>([^<]+)<\/h4>/g),
    ([, company]) => company,
  ));
}

function portfolioCards(article) {
  return new Map(Array.from(
    article.matchAll(/<section class="portfolio-card" id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g),
    ([, id, card]) => [id, card],
  ));
}

function links(markup) {
  return Array.from(
    markup.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g),
    ([, href]) => new URL(href.replaceAll("&amp;", "&"), "https://shangchian.github.io/resume/").href,
  );
}

function attachmentLinks(article) {
  const list = article.match(/<div class="attachment-list">([\s\S]*?)<\/div>/)?.[1];
  assert.ok(list);
  return links(list);
}

const featuredIds = ["energy-platform", "indigenous-knowledge", "hamastar-cicd", "giant-wms"];

function checkPublicYuchenPage(html) {
  const article = resumeArticle(html);
  assert.match(article, /<h4>凡立橙股份有限公司<\/h4>\s*<p>App \/ Web 跨平台開發負責人<\/p>/);
  assert.match(article, /<h4>銳宇能源股份有限公司<\/h4>\s*<p>全端 \/ IoT 跨平台開發負責人<\/p>/);
  const hamastar = article.match(/<h4>哈瑪星科技股份有限公司<\/h4>[\s\S]*?<\/section>/)?.[0];
  assert.ok(hamastar);
  assert.match(hamastar, /<li>[^<]*主導 Code Review，追蹤進度並控管需求變更風險[^<]*<\/li>/);
  assert.match(html, />下載 PDF<\/button>/);
  assert.doesNotMatch(html, />下載 JSON<\/button>|<textarea\b/);
  return article;
}

test("renders the read-only two-page Yuchen selection", async () => {
  const response = await render("/?profile=yuchen-manager");
  assert.equal(response.status, 200);
  const html = await response.text();
  const article = checkPublicYuchenPage(html);
  assert.match(html, />查看完整版<\/a>/);
  assert.match(article, /軟體課級主管 \/ 全端系統架構與專案管理/);
  assert.doesNotMatch(article, /App first, backend capable/);
  assert.match(article, /ASP\.NET Core Blazor/);
  for (const company of ["圓展科技股份有限公司", "高琪系統整合有限公司", "華碩電腦股份有限公司"]) {
    assert.ok(article.includes(`<h4>${company}</h4>`), `expanded job for ${company}`);
  }
  assert.equal(jobCompanies(article).size, 7);
  assert.deepEqual([...portfolioCards(article).keys()], featuredIds);
  assert.equal(attachmentLinks(article).length, 1);
});

test("the full Yuchen profile expands every job, project and supporting resource", async () => {
  const originalResponse = await render("/?resume=detail");
  const original = resumeArticle(await originalResponse.text());
  const response = await render("/?profile=yuchen-manager&resume=detail");
  assert.equal(response.status, 200);
  const html = await response.text();
  const full = checkPublicYuchenPage(html);
  assert.match(full, /軟體課級主管 \/ 全端系統架構與專案管理/);
  assert.doesNotMatch(html, />查看完整版<\/a>/);
  assert.deepEqual(jobCompanies(full), jobCompanies(original));
  assert.match(full, /台新人壽/);
  assert.match(full, /class="job-portfolio"[^>]*>ECO-Buddy 手機遊戲與營運後台導覽（PDF）/);
  const expected = portfolioCards(original);
  const actual = portfolioCards(full);
  assert.deepEqual([...actual.keys()].slice(0, 4), featuredIds);
  assert.deepEqual(new Set(actual.keys()), new Set(expected.keys()));
  for (const [id, card] of expected) {
    const fullLinks = links(actual.get(id));
    for (const href of links(card)) {
      assert.ok(fullLinks.includes(href), `missing resource for ${id}: ${href}`);
    }
  }
  assert.ok(links(actual.get("giant-wms")).some(href => href.endsWith("app-experience-2021-2024.pdf#page=3")));
  assert.deepEqual(new Set(attachmentLinks(full)), new Set(attachmentLinks(original)));
});

test("each Yuchen edition allows an explicit JSON backup without opening the editor", async () => {
  for (const suffix of ["", "&resume=detail"]) {
    const response = await render(`/?profile=yuchen-manager&mode=edit${suffix}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, />下載 JSON<\/button>/);
    assert.doesNotMatch(html, /<form\b|<textarea\b/);
    assert.equal(jobCompanies(resumeArticle(html)).size, suffix ? 9 : 7);
  }
});

test("an unrecognized profile falls back to the original detailed resume", async () => {
  const response = await render("/?profile=unknown&resume=detail");
  assert.equal(response.status, 200);
  const article = resumeArticle(await response.text());
  assert.match(article, /Flutter App \/ REST 後端 \/ 技術主導工程師/);
  assert.match(article, /id="ecoco-app"/);
  assert.match(article, /ASP\.NET Core Blazor/);
  assert.doesNotMatch(article, /軟體課級主管/);
});
