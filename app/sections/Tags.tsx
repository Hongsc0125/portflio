export default function Tags({ tech }: { tech: string | string[] }) {
  const tags =
    typeof tech === "string"
      ? tech.split(" ").map((t) => t.replaceAll("-", " "))
      : tech;
  return (
    <span className="tags">
      {tags.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </span>
  );
}
