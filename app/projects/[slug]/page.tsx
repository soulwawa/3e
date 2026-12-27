import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PlatformScale from "@/components/PlatformScale";
import { work } from "@/data/work";
import ProductFlow from "@/components/ProductFlow";
import ProjectCases from "@/components/ProjectCases";
import { Icon } from "@/components/Icon";
import { getPostBySlug, getProjectSlugs, markdownToHtml } from "@/lib/api";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectSlugs()
    .filter((s) => s.endsWith(".md"))
    .map((slug) => ({ slug: slug.replace(/\.md$/, "") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { title, description } = getPostBySlug(slug, ["title", "description"]);
  return {
    title,
    description,
    openGraph: { title, description, url: "/projects/" + slug, locale: "ko_KR", type: "article" },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getPostBySlug(slug, [
    "title", "site", "period", "skill", "slug", "images", "link", "content", "cases", "imageCaption", "headline",
  ]);
  if (!project.slug) notFound();

  const { title, site, period, images = [], link, cases, skill } = project;
  const content = await markdownToHtml(project.content || "");
  const job = work.find((entry) => entry.project === slug);
  const back = job ? "/#projects" : "/#personal";
  const section = job ? "실무 프로젝트" : "개인 프로젝트";
  const urls = [[site, "App Store"], [link, "제품 사이트"]];

  return (
    <article id="project-top" className="wrap project">
      <Link href={back} className="back">← {section}</Link>
      <div className="title-row">
        <h1>{title}</h1>
        <p>{job && job.company !== title && <>{job.company} · </>}{period || job?.period}</p>
      </div>
      <div className="overview">
        {job ? (
          <div className="topic">
            {job.role}
            {cases && <a href="#chapters">목차로 이동 ↓</a>}
          </div>
        ) : <div className="destinations">
          {urls.map(([href, text]) => href && (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer">
              {text}<Icon name="arrow" />
            </a>
          ))}
        </div>}
        <div>
          {job && <p className="project-heading">{project.headline}</p>}
          <div className="story" dangerouslySetInnerHTML={{ __html: content }} />
          {slug === "nolbal" && <PlatformScale />}
          {slug === "memopan" && <ProductFlow />}
        </div>
      </div>
      {cases && <ProjectCases title={title || slug} cases={cases} />}
      {images.length > 0 && (
        <figure className={"gallery" + (job ? " service-image" : "")} data-size={images.length}>
          {images.map((src, i) => (
            <a href={src} key={src} aria-label={title + " 화면 " + (i + 1) + " 크게 보기"}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={project.imageCaption || title + " 화면 " + (i + 1)} loading="lazy" />
            </a>
          ))}
          {project.imageCaption && <figcaption>{project.imageCaption}</figcaption>}
        </figure>
      )}
      {skill && (
        <dl className="tools">
          {[[skill.frontend, "앱과 웹"], [skill.backend, "서버와 저장소"], [skill.operation, "운영"]].map(
            ([description, term]) => description && (
              <div key={term}><dt>{term}</dt><dd>{description}</dd></div>
            )
          )}
        </dl>
      )}
      <Link href={job ? "/#project-" + slug : back} className="back">← {section}로 돌아가기</Link>
    </article>
  );
}
