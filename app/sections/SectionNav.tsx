"use client";
import { useEffect, useState } from "react";

type Item = { id: string; label: string };

export default function SectionNav({
  items,
  report = false,
}: {
  items: Item[];
  report?: boolean;
}) {
  const [active, setActive] = useState(items[0].id);
  useEffect(() => {
    const targets = items.map((item) => document.getElementById(item.id));
    function update() {
      let current = items[0].id;
      for (const target of targets) {
        if (
          target &&
          target.getBoundingClientRect().top <= window.innerHeight * 0.33
        )
          current = target.id;
      }
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 3
      ) {
        // Short sections can share the same final scroll position.
        const anchor = targets.find(
          (target) =>
            target &&
            target.id === window.location.hash.slice(1) &&
            target.getBoundingClientRect().top >= 0,
        );
        current = anchor?.id ?? items[items.length - 1].id;
      }
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [items]);
  return (
    <nav aria-label={report ? "문제 해결 사례 목차" : "포트폴리오 목차"}>
      {items.map(({ id, label }, i) => {
        const number = String(i + 1).padStart(2, "0");
        return (
          <a
            key={id}
            href={"#" + id}
            className={active === id ? "active" : undefined}
            aria-current={active === id ? "location" : undefined}
          >
            {report ? (
              id !== "screens" && <small>{number}</small>
            ) : (
              <>
                <i />
                {number} &nbsp;{" "}
              </>
            )}
            {label}
          </a>
        );
      })}
    </nav>
  );
}
