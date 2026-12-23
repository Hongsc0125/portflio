"use client";
import { ArrowUpRight, Copy } from "lucide-react";
import { toast } from "sonner";
import { email, git } from "../projects";

export default function ContactSection() {
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      toast.success("이메일 주소를 복사했습니다.");
    } catch {
      toast.error("이메일 주소를 직접 복사해 주세요. " + email);
    }
  }
  return (
    <footer id="contact">
      <h2>
        <small>06 /</small> 연락처
      </h2>
      <div>
        <a href={"mailto:" + email}>
          {email} <ArrowUpRight size={20} aria-hidden />
        </a>
        <button
          className="copy"
          aria-label="이메일 주소 복사"
          title="이메일 주소 복사"
          onClick={copyEmail}
        >
          <Copy size={16} aria-hidden />
        </button>
        <a href={git} target="_blank" rel="noopener noreferrer">
          GitHub <ArrowUpRight size={20} aria-hidden />
        </a>
        <a href="#top" aria-label="맨 위로">
          ↑
        </a>
      </div>
    </footer>
  );
}
