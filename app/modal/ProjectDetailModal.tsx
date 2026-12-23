"use client";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { projects, type ProjectId } from "../projects";

import { PhotoViewer, PhotoButton } from "./PhotoViewer";

const gallery = [
  {
    src: "/images/content_2/3.png",
    caption: "할머리 해커톤 발표",
    width: 4032,
    height: 3024,
  },
  {
    src: "/images/content_2/1.png",
    caption: "블레이버스 MVP 해커톤 현장 1",
    width: 3024,
    height: 4032,
  },
  {
    src: "/images/content_2/2.png",
    caption: "블레이버스 MVP 해커톤 현장 2",
    width: 4032,
    height: 3024,
  },
];
const links: Partial<Record<ProjectId, [string, string][]>> = {
  hair: [["서비스", "https://harmari-fe.vercel.app"]],
  site: [["사이트", "https://portflio-mauve-five.vercel.app"]],
};

const mediaTitles: Partial<Record<ProjectId, string>> = {
  crawler: "처리 구조",
  ai: "시연 영상",
  hair: "현장 사진",
};
const logos: Partial<Record<ProjectId, string>> = {
  foods: "dongwon",
  cloud: "dongwon",
  eai: "dongwon",
  youth: "1388_CI",
};

function ProjectDetails({ id }: { id: ProjectId }) {
  const project = projects[id];
  const resources = links[id] ?? [];
  const logo = logos[id];
  const mediaTitle = mediaTitles[id];
  const hasLinks = "url" in project || resources.length > 0;
  const workLabel = logo ? "담당 업무" : "구현 과정";
  const jumps = [
    ["intro", "개요"],
    ["work", workLabel],
    ["stack", "기술 스택"],
  ];
  if (mediaTitle) jumps.push(["media", mediaTitle]);
  if (hasLinks) jumps.push(["links", "링크"]);

  return (
    <>
      <nav className="detail-jumps" aria-label="상세 내용 바로가기">
        <form method="dialog">
          <button className="close" aria-label="닫기">
            ×
          </button>
        </form>
        {jumps.map(([key, label]) => (
          <button
            key={key}
            onClick={() => {
              const target = document.getElementById(id + "-" + key);
              target?.focus({ preventScroll: true });
              target?.scrollIntoView({ block: "start" });
            }}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="detail-body">
        <div id={id + "-intro"} tabIndex={-1}>
          <span className="kind">{project.kind}</span>
          <h2>
            {logo && (
              <Image
                src={"/images/logos/" + logo + ".png"}
                width={42}
                height={42}
                alt=""
                unoptimized
              />
            )}
            {project.name}
          </h2>
          <div className="detail-role">{project.role}</div>
          <p>{project.overview}</p>
        </div>

        <div id={id + "-work"} tabIndex={-1} className="detail-block">
          <h3>{workLabel}</h3>
          <ol className="detail-steps">
            {project.work.map((step, i) => (
              <li key={step.title}>
                <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  {"period" in step && (
                    <div className="step-period">{step.period}</div>
                  )}
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div id={id + "-stack"} tabIndex={-1} className="detail-block">
          <h3>기술 스택과 역할</h3>
          <dl className="detail-stack">
            {project.stack.map(([tools, purpose]) => (
              <div key={tools}>
                <dt>{tools}</dt>
                <dd>{purpose}</dd>
              </div>
            ))}
          </dl>
        </div>

        {mediaTitle && (
          <div id={id + "-media"} tabIndex={-1} className="detail-block">
            <h3>
              {project.name} {mediaTitle}
            </h3>
            {id === "crawler" && (
              <Image
                src="/portfolio/pipeline.svg"
                alt="수집한 랭킹 데이터를 큐를 거쳐 PostgreSQL에 저장하는 구조"
                width={960}
                height={450}
                unoptimized
              />
            )}
            {id === "ai" && (
              <video
                aria-label="AImigo 시연 영상"
                controls
                playsInline
                preload="metadata"
                src="/images/content_1/aimigo_simul.mp4"
              />
            )}
            {id === "hair" && (
              <PhotoViewer photos={gallery}>
                <div className="event-gallery">
                  {gallery.map(({ src, width, height, caption }, i) => (
                    <PhotoButton key={src} index={i}>
                      <Image
                        src={src}
                        alt={caption}
                        width={width}
                        height={height}
                        unoptimized
                      />
                    </PhotoButton>
                  ))}
                </div>
              </PhotoViewer>
            )}
          </div>
        )}
        {hasLinks && (
          <div id={id + "-links"} tabIndex={-1} className="detail-block">
            <h3>관련 링크</h3>
            <div className="project-links">
              {"url" in project && (
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  GitHub에서 보기 <ArrowUpRight size={20} aria-hidden />
                </a>
              )}
              {resources.map(([label, url]) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label} <ArrowUpRight size={20} aria-hidden />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default function ProjectButton({
  id,
  className,
  children,
}: {
  id: ProjectId;
  className: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  function show() {
    setOpen(true);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }
  return (
    <>
      <button
        className={className}
        data-project={id}
        aria-haspopup="dialog"
        onClick={show}
      >
        {children}
      </button>
      <dialog
        className="project-dialog"
        ref={dialog}
        aria-label={projects[id].name}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target !== e.currentTarget) return;
          const box = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < box.left ||
            e.clientX > box.right ||
            e.clientY < box.top ||
            e.clientY > box.bottom
          )
            e.currentTarget.close();
        }}
      >
        {open && <ProjectDetails id={id} />}
      </dialog>
    </>
  );
}
