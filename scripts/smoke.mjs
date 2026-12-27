import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import matter from "gray-matter";

const base = process.argv[2] ?? "http://127.0.0.1:3000";
const request = (path, method = "GET") =>
  fetch(new URL(path, base), { method, signal: AbortSignal.timeout(5000) });
const files = (await readdir("_projects")).filter((file) => file.endsWith(".md"));
assert(files.length > 0, "Project fixtures must exist");

for (const mapping of ["{}", "{ value: 1 }"]) {
  const aliases = Array(101).fill("*base").join(", ");
  assert.throws(
    () => matter(`---\nbase: &base ${mapping}\nmerged:\n  <<: [${aliases}]\n---\n`),
    { name: "YAMLException" },
    "Excessive YAML merge sequences must be rejected",
  );
}

const home = await request("/");
assert.equal(home.status, 200, "Home page");
const homeHtml = (await home.text()).replaceAll("<!-- -->", "");
assert(homeHtml.includes('<div id="builds" class="wrap"><section id="about"'), "Legacy application URL begins with the introduction");
const sectionIds = ["builds", "about", "work", "skills", "projects", "personal", "contact"];
for (const id of sectionIds) assert.equal(homeHtml.split('id="' + id + '"').length, 2, "One home anchor for " + id);
const navigation = [...homeHtml.split("</header>")[0].matchAll(/<a href="#([^"]+)">([^<]+)<\/a>/g)].map(match => match.slice(1));
assert.deepEqual(navigation, [["work","경력"], ["projects","실무 프로젝트"], ["personal","개인 프로젝트"], ["contact","연락처"]]);
const offsets = sectionIds.map((id) => homeHtml.indexOf(`id="${id}"`));
assert(offsets.every((position, i) => position > (offsets[i - 1] ?? -1)), "Work precedes personal projects");
const projectLinks = [...homeHtml.matchAll(/href="(\/projects\/[^"#]+)"/g)].map((match) => match[1]);
for (const file of files) {
  const url = `/projects/${file.slice(0, -3)}`;
  assert(projectLinks.includes(url), `Missing home link to ${url}`);
}
assert(!homeHtml.includes("일하는 방식"), "Retired work habits section");
const employers = ["connexioh", "nolbal", "baropharm", "algorlab", "lifip", "sysmate", "dplatform"];
for (const id of employers) assert(homeHtml.includes('id="' + id + '"'), "Career path " + id);
assert(["누적 회원 약 108만 명","누적 거래액 257억 원","공시 원문","kind.krx.co.kr"].every(f => homeHtml.includes(f)), "Public platform figures");
const jobs = ["memopan", "nolbal", "baropharm", "algolab", "sysmate", "malinfo"];
const publicCopy = (html) => !/무중단|무장애|지원서|연봉|CAREER-|\/Users\//.test(html);
assert(publicCopy(homeHtml), "Public scope on home");
const hero = homeHtml.split('id="work"')[0];
assert(["7년 이상", "고석만", "백엔드"].every(f => hero.includes(f)), "Career on entry");
const highlights = [...hero.matchAll(/<a href="(\/projects\/[^"]+)">([\s\S]*?)<\/a>/g)];
const outcomes = [
  ["/projects/nolbal", "백엔드 파트장", "누적 회원 약 108만 명", "2021년 말", "플랫폼 규모"],
  ["/projects/memopan", "기존 매모판", "전체 인프라 비용", "약 40% 절감에 기여", "팀 성과"],
  ["/projects/memopan#sync", "대형 계정 상품 동기화", "수 시간", "수 분", "동일 환경·파일", "변경 전 반복 측정, 변경 후 1회"],
];
assert.equal(highlights.length, outcomes.length, "Three linked highlights on entry");
for (const [index, [href, ...scope]] of outcomes.entries()) {
  const [, target, text] = highlights[index];
  assert.equal(target, href);
  for (const phrase of scope) assert(text.includes(phrase), href + ": " + phrase);
}
const cases = ["api", "query", "auth", "sync", "product", "worker", "rollout"];
let imageCount = 0;

for (const file of files) {
  const slug = file.slice(0, -3);
  const { data } = matter(await readFile(`_projects/${file}`, "utf8"));
  const response = await request(`/projects/${slug}`);
  assert.equal(response.status, 200, slug);
  const html = (await response.text()).replaceAll("<!-- -->", "");
  const origin = jobs.includes(slug) ? "projects" : "personal";
  const returnId = jobs.includes(slug) ? "project-" + slug : "personal";
  assert(publicCopy(html), slug + ": public scope");
  assert(homeHtml.includes('id="' + returnId + '"'), slug + ": matching home target");
  const backs = [...html.matchAll(/<a (?=[^>]*class="back")[^>]*href="\/#([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(backs, [origin, returnId], slug + ": both return paths");
  if (jobs.includes(slug)) assert(data.headline && homeHtml.includes(data.headline) && html.includes(data.headline), slug + ": headline matches project index");
  for (const {id} of data.cases ?? []) {
    assert(html.includes('href="#' + id + '"') && html.includes('id="' + id + '"'), slug + ": section " + id);
  }
  for (const href of homeHtml.matchAll(/href="\/projects\/([^"#]+)#([^"]+)"/g)) {
    if (href[1] === slug) assert(html.includes('id="' + href[2] + '"'), slug + ": deep link to " + href[2]);
  }
  const experience = {
    nolbal: ["누적 회원 약 108만 명", "누적 거래액 257억 원", "kind.krx.co.kr", "공시 원문", "2021년 6월", "2021년 12월", "2022년 6월", "외부 채널", "QuickSight", "DevOps", "React", "정산 업무", "사용자 행동"],
    baropharm: ["약국", "REST API", "Django", "Next.js", "운영팀", "파트너사", "영업"],
    algolab: ["알고퀵", "접수", "GraphQL", "AWS"],
    sysmate: ["SVG", "키오스크", "Django"],
    malinfo: ["수집", "분류", "조회", "Python"],
  };
  for (const keyword of experience[slug] ?? []) assert(html.includes(keyword), slug + ": " + keyword);
  const title = data.title.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  assert(html.includes(`<title>${title}`), `${slug}: page title`);
  assert(html.includes(`name="description" content="${data.description}"`), `${slug}: description`);
  for (const url of [data.site, data.link].filter(Boolean)) {
    assert(html.includes(`href="${url}"`), `${slug}: product link`);
  }
  if (slug === "memopan") {
    assert.deepEqual(data.cases.map((item) => item.id), cases);
    assert(html.includes("상품별 메시지") && html.includes("판매자별 메시지"), "Both data paths on detail");
    for (const fact of ["2025년 7월", "11월 정식 출시", "가시성 제한 시간", "세 변경", "한 번 측정", "상품 동기화", "화면 담당자", "ALB Slow Start"]) {
      assert(html.includes(fact), `Case context: ${fact}`);
    }
    assert(html.includes("파일을 만든 뒤") && html.includes("지우기 전") && html.includes("버전을 확인"), "Version check before removal");
    assert(html.includes("DevOps") && html.includes("직전 이미지"), "Deployment and rollback responsibilities");
    assert(html.includes("앱 로그") && html.includes("삭제 대상 수"), "Scope of post-deployment checks");
    assert(html.includes("처음부터 다시 실행") && html.includes("반환 기록이 없어"), "Worker restart and observation limits");
    const product = html.match(/<section id="product"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
    assert(product.includes("접근을 거절") && product.includes("하루 동안"), "Observation belongs to the worker's failed lookups");
    assert(html.includes("DTO") && html.includes("JSON") && !product.includes("DTO"), "API writes and worker reads are separate");
    assert(html.includes("쿠버네티스에서 교체 성공") && html.includes("중단 기준") && html.includes("CloudWatch") && html.includes("Grafana"), "Deployment decision and handoff");
    const section = (id) => html.split('<section id="' + id + '"')[1].split("</section>")[0];
    for (const [id, required] of Object.entries({
      api: ["Spring Boot", "변경분", "화면 담당자", "JSON"],
      query: ["JPA", "QueryDSL", "세 목록", "Redis"],
      auth: ["Spring Security", "DevOps", "외부 API"],
      sync: ["같은 운영 환경", "세 변경", "큐 대기", "후속 분석"],
    })) assert(required.every(s => section(id).includes(s)), "Self-contained technical evidence in " + id);
  }
  if (["hi-inven-ios", "price-recall", "tiny-moments"].includes(slug)) {
    assert(html.includes("AI 에이전트"), `${slug}: development attribution`);
  }
  if (slug === "checktodo") assert(html.includes("12,000명") && html.includes("팀과 함께") && html.includes("Flutter"), "CheckTodo attribution");
  if (slug === "hi-inven-ios") assert(!html.includes("1,668"), "Historical users stay with the original product");
  if (slug === "hi-inven") assert(html.includes("1,668"), "Original service registration count");
  for (const image of data.images ?? []) {
    assert(html.includes(`src="${image}"`), `${slug}: gallery image`);
    const asset = await request(image, "HEAD");
    assert.equal(asset.status, 200, `${slug}: ${image}`);
    imageCount++;
  }
}

const missing = await request("/projects/nonexistent-smoke-test");
assert.equal(missing.status, 404, "Unknown project");
const traversal = await request("/projects/%2e%2e%2fpackage.json");
assert([400, 404].includes(traversal.status), "Encoded path traversal must be rejected");

const sitemapResponse = await request("/sitemap.xml");
assert.equal(sitemapResponse.status, 200);
const sitemap = await sitemapResponse.text();
assert.equal((sitemap.match(/<loc>/g) ?? []).length, files.length + 1);
for (const file of files) assert(sitemap.includes(`/projects/${file.slice(0, -3)}</loc>`));
const robotsResponse = await request("/robots.txt");
assert.equal(robotsResponse.status, 200);
assert((await robotsResponse.text()).includes("Sitemap: https://www.3es.dev/sitemap.xml"));

console.log(`PASS: YAML merge limits, home, ${files.length} projects, ${imageCount} images, metadata, 404, path rejection, sitemap and robots.`);
