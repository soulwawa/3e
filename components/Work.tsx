import Link from "next/link";
import { work, education } from "@/data/work";
import PlatformScale from "./PlatformScale";
import { Icon } from "./Icon";

export default function Work() {
  return (
    <section id="work" className="history">
      <h2 id="skills" className="section-title">경력</h2>
      <div>
        {work.map((job) => (
          <article className="job" key={job.id} id={job.id}>
            <div className="employer">
              <h3>{job.project ? (
                <Link href={"/projects/" + job.project}>
                  {job.company} <Icon name="arrow" className="h-4 w-4" />
                </Link>
              ) : job.company}</h3>
              <p>{job.role}</p>
              <p className="period">{job.period}</p>
            </div>
            <div>
              <p className="summary">{job.summary}</p>
              {job.id === "nolbal" && <PlatformScale />}
            </div>
          </article>
        ))}
        <details className="background">
          <summary>교육과 학력 <Icon name="chevron" /></summary>
          {education.map(([place, period, text]) => (
            <div key={place} className="brief">
              <strong>{place}</strong>
              <span className="period">{period}</span>
              <span>{text}</span>
            </div>
          ))}
        </details>
      </div>
    </section>
  );
}
