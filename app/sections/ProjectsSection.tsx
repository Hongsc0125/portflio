"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../projects";
import ProjectButton from "../modal/ProjectDetailModal";
import Tags from "./Tags";

const covers = [
  ["crawler", "개인"],
  ["ai", "팀"],
  ["hair", "팀"],
  ["bot", "개인"],
  ["site", "개인"],
] as const;

export default function ProjectsSection() {
  const [filter, setFilter] = useState("전체");
  return (
    <section id="projects">
      <div className="filters">
        <h2>
          <small>03 /</small> 사이드 프로젝트
        </h2>
        <div role="group" aria-label="사이드 프로젝트 유형">
          {["전체", "개인", "팀"].map((label) => (
            <button
              key={label}
              onClick={() => setFilter(label)}
              aria-pressed={filter === label}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="project-gallery">
        {covers
          .filter(([, kind]) => filter === "전체" || kind === filter)
          .map(([id]) => (
            <ProjectButton key={id} id={id} className="tile">
              <span className="cover">
                <Image
                  src={"/portfolio/" + id + ".svg"}
                  alt=""
                  width={800}
                  height={500}
                  unoptimized
                />
              </span>
              <span className="details">
                <span className="kind">{projects[id].kind}</span>
                <strong>
                  {projects[id].name}
                  <ArrowUpRight size={20} aria-hidden />
                </strong>
                <span className="summary">{projects[id].intro}</span>
                <Tags tech={projects[id].tech} />
              </span>
            </ProjectButton>
          ))}
      </div>
    </section>
  );
}
