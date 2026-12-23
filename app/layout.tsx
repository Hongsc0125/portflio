import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "next-themes";
import { ThemeToaster } from "@/components/ThemeToggle";
import "./globals.css";
import "./projects.css";
import "./operations.css";

export const metadata: Metadata = {
  title: { default: "홍성철 포트폴리오", template: "%s — 홍성철 포트폴리오" },
  description:
    "AI를 활용해 기획부터 운영까지 직접 해내는 백엔드 개발자 홍성철의 운영 중인 서비스 깹터기·스코어2와 사이드 프로젝트, 경력, 기술 스택을 소개합니다.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="systems" id="top">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
        >
          {children}
          <ThemeToaster />
        </ThemeProvider>
        {process.env.VERCEL === "1" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
