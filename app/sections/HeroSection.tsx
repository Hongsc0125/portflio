import { Github, Mail } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { email, git } from "../projects";
import SectionNav from "./SectionNav";

export default function HeroSection() {
  return (
    <aside id="hero">
      <div className="profile-top">
        <div className="terminal">
          <b>&gt;_</b> hongsc0125
        </div>
        <ThemeToggle />
      </div>
      <h1>
        홍성철<span>.</span>
      </h1>
      <div className="jobtitle">Backend Developer</div>
      <p>
        회사에서는 시스템과 시스템을 잇는 연계 시스템을 개발하고, 개인
        서비스 깹터기와 스코어2를 직접 만들어 운영합니다.
      </p>
      <SectionNav
        items={[
          { id: "about", label: "소개" },
          { id: "operations", label: "운영 중인 서비스" },
          { id: "projects", label: "사이드 프로젝트" },
          { id: "experience", label: "경력" },
          { id: "skills", label: "기술 스택" },
          { id: "contact", label: "연락처" },
        ]}
      />
      <div className="links">
        <a href={git} target="_blank" rel="noopener noreferrer">
          <Github size={20} strokeWidth={1.8} aria-hidden /> GitHub
        </a>
        <a href={"mailto:" + email}>
          <Mail size={20} strokeWidth={1.8} aria-hidden /> 이메일
        </a>
      </div>
    </aside>
  );
}
