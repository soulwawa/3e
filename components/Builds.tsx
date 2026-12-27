import Link from "next/link";
import { apps, archive } from "@/data/builds";
import { work } from "@/data/work";
import { Icon } from "./Icon";
import { getPostBySlug } from "@/lib/api";

function ProjectLink({ slug }: { slug: string }) {
  const { headline, description, cases } = getPostBySlug(slug, ["headline", "description", "cases"]);
  const job = work.find((item) => item.project === slug);
  if (!job) throw new Error("Missing employment record for " + slug);
  const href = "/projects/" + slug;
  return (
    <article id={"project-" + slug}>
      <Link href={href} className="project-link">
        <span>{job.company}</span>
        <h3>{headline}</h3>
        <Icon name="arrow" />
        <p>{description}</p>
      </Link>
      {cases && (
        <nav className="shortcuts" aria-label={job.company + " 상세 바로가기"}>
          {cases.filter(({ id }) => slug !== "memopan" || ["api", "sync", "rollout"].includes(id)).map((item) => (
            <Link key={item.id} href={href + "#" + item.id}>{item.label}</Link>
          ))}
        </nav>
      )}
    </article>
  );
}

export function ProfessionalProjects() {
  return (
    <section id="projects" className="ruled professional">
      <h2 className="section-title">실무 프로젝트</h2>
      <div className="featured">
        <ProjectLink slug="nolbal" />
        <ProjectLink slug="memopan" />
      </div>
      <div className="project-list">
        {["baropharm", "algolab", "sysmate", "malinfo"].map((slug) => (
          <ProjectLink key={slug} slug={slug} />
        ))}
      </div>
    </section>
  );
}

export function PersonalProjects() {
  return (
    <section id="personal" className="ruled collection">
      <h2 className="section-title">개인 프로젝트</h2>
      <p className="app-credits">안녕재고는 혼자 기획·개발해 웹과 모바일로 출시하고 서비스 종료까지 운영했습니다. CheckTodo는 앱 개발을 전담하고 팀과 함께 각국에 맞춰 제품과 스토어 소개를 현지화했습니다.</p>
      <ul>
        {archive.map((app) => (
          <li key={app.slug}>
            <Link className="archive-link" href={"/projects/" + app.slug}>
              <span>{app.name}</span>
              <span>{app.note}</span>
              <Icon name="arrow" />
            </Link>
          </li>
        ))}
      </ul>
      <h3 className="apps-heading">최근 출시한 iOS 앱</h3>
      <p className="app-credits">세 앱은 AI 에이전트를 활용해 개발했습니다. 제품에 따라 기기에 저장할 데이터와 서버에서 관리할 데이터를 정하고, 구현 검증과 앱 심사 대응, 출시 후 업데이트를 맡았습니다.</p>
      <div className="app-list">
        {apps.map((app) => (
          <Link className="app-link" key={app.slug} href={"/projects/" + app.slug}>
            <div className={"preview " + app.slug}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={app.image} width="553" height="1200" alt={app.alt} loading="lazy" />
            </div>
            <h4>{app.name} <Icon name="arrow" /></h4>
            <p>{app.note}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
