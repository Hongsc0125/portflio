import Tags from "./Tags";

const skills = {
  Backend: "Java Spring-Boot Python FastAPI Rust Node.js REST-API",
  Integration: "EAI ESB JMS SAP SOAP",
  Data: "PostgreSQL Oracle MySQL MongoDB Redis Tibero",
  Infra: "AWS Docker Kubernetes CI/CD GitHub-Actions Vercel",
  AI: "Claude-Code Codex OpenAI AI/ML PyTorch TensorFlow",
  Frontend: "React Next.js Vue TypeScript JavaScript Tailwind-CSS",
};

export default function SkillsSection() {
  return (
    <section id="skills">
      <h2>
        <small>05 /</small> 기술 스택
      </h2>
      {Object.entries(skills).map(([label, tech]) => (
        <div className="stack" key={label}>
          <strong>{label}</strong>
          <Tags tech={tech} />
        </div>
      ))}
    </section>
  );
}
