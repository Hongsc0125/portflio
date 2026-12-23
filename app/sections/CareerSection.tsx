import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ProjectButton from "../modal/ProjectDetailModal";
import { projects } from "../projects";
import Tags from "./Tags";

const jobs = [
  ["foods", "2026.06.01 – 2027.01.31"],
  ["cloud", "2026.02.02 – 2026.05.01"],
  ["eai", "2025.04.22 – 2026.01.31"],
  ["youth", "2024.01 – 2025.04"],
] as const;

export default function CareerSection() {
  return (
    <section id="experience">
      <h2 id="career">
        <small>04 /</small> 경력
      </h2>
      <div className="company">
        <Image
          src="/images/logos/metabuild.png"
          width={56}
          height={56}
          alt=""
          unoptimized
        />
        <div>
          <h3>메타빌드</h3>
          <p>연계·미들웨어 솔루션 / 백엔드 개발자</p>
        </div>
        <time>2024.01 — 현재</time>
      </div>
      {jobs.map(([id, period]) => (
        <ProjectButton key={id} id={id} className="job">
          <span className="period">{period}</span>
          <span>
            <strong>{projects[id].name}</strong>
            <span className="summary">{projects[id].intro}</span>
            <Tags tech={projects[id].tech} />
            <span className="job-more">
              {projects[id].work.length}개 업무 자세히 보기
            </span>
          </span>
          <ArrowUpRight size={20} aria-hidden />
        </ProjectButton>
      ))}
    </section>
  );
}
