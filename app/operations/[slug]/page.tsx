import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import { PhotoButton, PhotoViewer, type Photo } from "../../modal/PhotoViewer";
import SectionNav from "../../sections/SectionNav";
import Tags from "../../sections/Tags";
import ServiceCover from "../ServiceCover";
import { services, serviceSlugs, type Incident } from "../services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}
async function getSlug(params: Props["params"]) {
  const { slug } = await params;
  return serviceSlugs.find((s) => s === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = services[await getSlug(params)];
  return { title: service.title + " 문제 해결 사례", description: service.intro };
}

function Thumbnail({ index, photo }: { index: number; photo: Photo }) {
  return (
    <PhotoButton index={index} className="photo">
      <span>
        <Image
          src={photo.src}
          width={photo.width}
          height={photo.height}
          unoptimized
          alt=""
        />
      </span>
      <span>
        {photo.caption} <i aria-hidden>⤢</i>
      </span>
    </PhotoButton>
  );
}
function Chart({ data }: { data: NonNullable<Incident["chart"]> }) {
  const [title, caption, max, rows] = data;
  return (
    <div className="chart">
      <h4>{title}</h4>
      <p>{caption}</p>
      {rows.map(([label, value, text]) => (
        <div key={label}>
          <span>{label}</span>
          <span aria-hidden className="track">
            <span style={{ width: (100 * value) / max + "%" }} />
          </span>
          <b>{text}</b>
        </div>
      ))}
    </div>
  );
}

export default async function ReportPage({ params }: Props) {
  const slug = await getSlug(params);
  const service = services[slug];
  const other = slug === "score2" ? "kkaetery" : "score2";
  const items = service.cases.map((incident, i) => ({
    id: "case-" + i,
    label: incident.category,
  }));
  return (
    <div className="report">
      <header>
        <Link href="/#operations">← 운영 중인 서비스</Link>
        <nav aria-label="페이지 바로가기">
          <a href="#work">문제 해결</a>
          <a href="#screens">화면 모음</a>
          <ThemeToggle />
        </nav>
      </header>
      <main>
        <PhotoViewer photos={service.photos}>
          <div className="report-hero">
            <div>
              <div className="op-meta">{service.label}</div>
              <h1>
                {service.title}
                <span>.</span>
              </h1>
              <p>{service.intro}</p>
              <Tags tech={service.stack} />
              <a className="screens-link" href="#screens">
                화면 {service.photos.length}장 보기 ↓
              </a>
            </div>
            <PhotoButton index={service.cover.desktop} label="대표 화면 확대">
              <ServiceCover slug={slug} />
            </PhotoButton>
          </div>
          <div className="read">
            <SectionNav
              report
              items={[...items, { id: "screens", label: "화면 모음 ↘" }]}
            />
            <div id="work">
              {service.cases.map((incident, i) => (
                <article key={incident.title} id={items[i].id}>
                  <div className="op-meta">
                    <span>
                      {String(i + 1).padStart(2, "0")} &nbsp; / &nbsp;{" "}
                      {incident.category}
                    </span>
                    <time>{incident.date}</time>
                  </div>
                  <h3>{incident.title}</h3>
                  <dl>
                    <dt>문제</dt>
                    <dd>{incident.issue}</dd>
                    <dt>분석</dt>
                    <dd>{incident.analysis}</dd>
                    <dt>해결</dt>
                    <dd>{incident.fix}</dd>
                    <dt>검증</dt>
                    <dd>{incident.result}</dd>
                  </dl>
                  {incident.chart && <Chart data={incident.chart} />}
                  {incident.metrics && (
                    <dl className="incident-metrics">
                      {incident.metrics.map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {incident.photos && (
                    <div className="related">
                      {incident.photos.map((index) => (
                        <Thumbnail
                          key={index}
                          index={index}
                          photo={service.photos[index]}
                        />
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
          <section id="screens">
            <h2>
              화면 모음 <small>/ {service.photos.length}</small>
            </h2>
            <p>{service.source}</p>
            <div className="screens">
              {service.photos.map((photo, i) => (
                <Thumbnail key={photo.src} index={i} photo={photo} />
              ))}
            </div>
          </section>
        </PhotoViewer>
        <footer>
          <Link href="/#operations">← 포트폴리오</Link>
          <Link href={"/operations/" + other}>
            {services[other].title} 문제 해결 사례 →
          </Link>
        </footer>
      </main>
    </div>
  );
}
