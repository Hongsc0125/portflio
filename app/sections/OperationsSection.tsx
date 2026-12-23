import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ServiceCover from "../operations/ServiceCover";
import { services, serviceSlugs } from "../operations/services";

export default function OperationsSection() {
  return (
    <section id="operations">
      <h2>
        <small>02 /</small> 운영 중인 서비스
      </h2>
      <div className="op-grid">
        {serviceSlugs.map((slug) => {
          const s = services[slug];
          return (
            <Link key={slug} className="service" href={"/operations/" + slug}>
              <ServiceCover slug={slug} />
              <span className="op-meta">{s.label}</span>
              <strong>
                {s.title} <ArrowUpRight size={20} aria-hidden />
              </strong>
              <span className="service-intro">{s.intro}</span>
              <b>{s.featured}</b>
              <span className="summary">{s.description}</span>
              <span className="op-more">
                문제 해결 {s.cases.length}건 <i>·</i> 화면 {s.photos.length}장
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
