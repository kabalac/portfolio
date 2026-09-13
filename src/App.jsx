import { useEffect, useRef } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    type: "RAG / AI ASSISTANT",
    title: "University\nKnowledge Assistant",
    description:
      "An AI-powered knowledge assistant combining institutional documents, retrieval-augmented generation and web information into a practical conversational experience.",
    tags: ["RAG", "FastAPI", "LLMs", "Python"],
    href: "https://github.com/kabalac/AIFIP-KarthiBS-ISE-UniversityAssistantRAG",
    visual: "rag",
  },
  {
    number: "02",
    type: "AGENTIC AI / AUTOMATION",
    title: "PrinciFlow\nAI",
    description:
      "An intelligent workflow concept for communication, action management and follow-up — designed around turning information into timely action.",
    tags: ["Agentic AI", "Automation", "Workflows"],
    href: "#contact",
    visual: "flow",
  },
  {
    number: "03",
    type: "RESEARCH / INTELLIGENT SYSTEMS",
    title: "AI Research\n& Experiments",
    description:
      "Research and experimentation across deep learning, NLP, anomaly detection and practical intelligent systems.",
    tags: ["Deep Learning", "NLP", "Research"],
    href: "#research",
    visual: "research",
  },
];

const capabilities = [
  ["01", "GENERATIVE AI", "LLMs · RAG · Embeddings · Agents"],
  ["02", "INTELLIGENT SYSTEMS", "Deep Learning · NLP · Computer Vision"],
  ["03", "AI ENGINEERING", "Python · FastAPI · React · APIs"],
  ["04", "AUTOMATION", "Workflows · Tool use · Process design"],
];

function App() {
  const progressRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);

  useEffect(() => {
    const reveal = () => {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      document.documentElement.style.setProperty("--scroll-y", `${window.scrollY * 0.08}px`);
    };

    const onPointerMove = (event) => {
      if (!cursorRef.current || !cursorDotRef.current) return;
      cursorRef.current.style.transform = `translate3d(${event.clientX - 18}px, ${event.clientY - 18}px, 0)`;
      cursorDotRef.current.style.transform = `translate3d(${event.clientX - 3}px, ${event.clientY - 3}px, 0)`;
    };

    const onPointerOver = (event) => {
      const target = event.target.closest("a, button, .project-card, .capability-row");
      if (target) document.body.classList.add("cursor-active");
    };

    const onPointerOut = (event) => {
      const target = event.target.closest("a, button, .project-card, .capability-row");
      if (target) document.body.classList.remove("cursor-active");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("mouseover", onPointerOver);
    window.addEventListener("mouseout", onPointerOut);
    onScroll();
    reveal();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("mouseover", onPointerOver);
      window.removeEventListener("mouseout", onPointerOut);
    };
  }, []);

  return (
    <div className="app">
      <div className="scroll-progress" ref={progressRef} />
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-dot" ref={cursorDotRef} />
      <div className="noise" />

      <nav className="navbar">
        <a className="brand" href="#top" aria-label="Karthi Balasundaram home">
          <span className="brand-mark">KB</span>
          <span className="brand-name">Karthi Balasundaram</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#work">Work</a>
          <a href="#research">Research</a>
        </div>
        <a className="nav-button magnetic" href="#contact">Let's Connect <span>↗</span></a>
      </nav>

      <main id="top">
        <section className="hero cinematic-section">
          <div className="hero-grid" />
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />

          <div className="hero-content">
            <p className="eyebrow hero-eyebrow reveal">AI ENGINEER · EDUCATOR · BUILDER</p>
            <h1 className="hero-title">
              <span className="hero-line reveal">I BUILD</span>
              <span className="hero-line hero-accent reveal reveal-delay-1">INTELLIGENT</span>
              <span className="hero-line reveal reveal-delay-2">EXPERIENCES.</span>
            </h1>
            <div className="hero-bottom reveal reveal-delay-3">
              <p className="hero-description">
                Karthi Balasundaram — building practical systems with Artificial Intelligence,
                Deep Learning, Generative AI, RAG, Agentic AI and automation.
              </p>
              <a href="#work" className="hero-cta magnetic">Explore the work <span>↓</span></a>
            </div>
          </div>

          <div className="ai-orbit" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="orbit-node node-one" />
            <div className="orbit-node node-two" />
            <div className="orbit-node node-three" />
            <div className="orbit-core"><span>AI</span></div>
          </div>

          <div className="hero-meta">
            <span>01 / 06</span>
            <span>SCROLL TO EXPLORE</span>
          </div>
        </section>

        <section id="about" className="statement-section cinematic-section">
          <div className="section-kicker reveal">01 — THE PERSON BEHIND THE SYSTEMS</div>
          <div className="statement-wrap">
            <h2 className="statement-title reveal">
              Engineer by mindset.<br />
              <span>Educator by passion.</span>
            </h2>
            <div className="statement-copy reveal reveal-delay-1">
              <p>
                I work at the intersection of engineering, artificial intelligence and education —
                turning emerging technologies into useful systems people can actually interact with.
              </p>
              <p>
                I build, teach and research with a practical mindset: understand the problem first,
                choose the right intelligence, then make the result useful.
              </p>
            </div>
          </div>
        </section>

        <section id="capabilities" className="capabilities-section cinematic-section">
          <div className="section-heading reveal">
            <p className="section-kicker">02 — WHAT I BUILD</p>
            <h2>Intelligence,<br /><span>made useful.</span></h2>
          </div>

          <div className="capability-list">
            {capabilities.map(([number, title, detail]) => (
              <div className="capability-row reveal" key={number}>
                <span className="capability-number">{number}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
                <span className="capability-arrow">↗</span>
              </div>
            ))}
          </div>

          <div className="ticker" aria-hidden="true">
            <div className="ticker-track">
              <span>RAG</span><i>✦</i><span>AGENTS</span><i>✦</i><span>AUTOMATION</span><i>✦</i><span>GENERATIVE AI</span><i>✦</i>
              <span>RAG</span><i>✦</i><span>AGENTS</span><i>✦</i><span>AUTOMATION</span><i>✦</i><span>GENERATIVE AI</span><i>✦</i>
            </div>
          </div>
        </section>

        <section id="work" className="work-section cinematic-section">
          <div className="section-heading work-heading reveal">
            <p className="section-kicker">03 — SELECTED WORK</p>
            <h2>Systems I've<br /><span>built.</span></h2>
            <p className="section-description">A few practical experiments and products where AI moves from an idea into an actual workflow.</p>
          </div>

          <div className="project-stack">
            {projects.map((project) => (
              <article className="project-card reveal" key={project.number}>
                <div className="project-info">
                  <div className="project-topline"><span>{project.number}</span><span>{project.type}</span></div>
                  <h3>{project.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
                  <p>{project.description}</p>
                  <div className="card-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <a className="project-link magnetic" href={project.href} target={project.href.startsWith("http") ? "_blank" : undefined} rel={project.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                    {project.href.startsWith("http") ? "View project" : "Explore"} <span>↗</span>
                  </a>
                </div>
                <div className={`project-visual ${project.visual}`} aria-hidden="true">
                  {project.visual === "rag" && <><div className="visual-label">RETRIEVE</div><div className="doc doc-a" /><div className="doc doc-b" /><div className="doc doc-c" /><div className="visual-core">LLM</div><div className="visual-line line-a" /><div className="visual-line line-b" /></>}
                  {project.visual === "flow" && <><div className="flow-node">INPUT</div><div className="flow-line" /><div className="flow-node active">AI</div><div className="flow-line" /><div className="flow-node">ACTION</div><div className="flow-orbit" /></>}
                  {project.visual === "research" && <><div className="research-grid-art" /><div className="research-pulse" /><span className="research-code">MODEL / DATA / SIGNAL</span></>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="research" className="research-section cinematic-section">
          <div className="research-intro reveal">
            <p className="section-kicker">04 — RESEARCH & IDEAS</p>
            <h2>Always<br /><span>exploring.</span></h2>
          </div>
          <div className="research-content">
            <p className="research-lead reveal">My research and experimentation focus on how intelligent systems can move beyond demos and become useful in real-world settings.</p>
            <div className="research-items">
              <div className="research-item reveal"><span>01</span><div><h3>Deep Learning & NLP</h3><p>Exploring modern architectures, language understanding and practical model applications.</p></div></div>
              <div className="research-item reveal"><span>02</span><div><h3>Anomaly & Voice Phishing Detection</h3><p>Researching intelligent approaches for detecting unusual patterns and voice-based threats.</p></div></div>
              <div className="research-item reveal"><span>03</span><div><h3>Generative AI Systems</h3><p>Studying retrieval, agents and automation patterns that make LLM applications more reliable and useful.</p></div></div>
            </div>
          </div>
        </section>

        <section className="philosophy-section cinematic-section">
          <div className="philosophy-bg">THINK<br />BUILD<br />TEACH</div>
          <div className="philosophy-content reveal">
            <p className="section-kicker">05 — HOW I THINK</p>
            <h2>I don't just build AI.<br /><span>I make it useful.</span></h2>
            <div className="process-line">
              <span>UNDERSTAND</span><i>→</i><span>DESIGN</span><i>→</i><span>BUILD</span><i>→</i><span>TEST</span><i>→</i><span>IMPROVE</span>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section cinematic-section">
          <div className="contact-glow" />
          <div className="contact-content reveal">
            <p className="section-kicker">06 — LET'S CONNECT</p>
            <h2>Have an idea?<br /><span>Let's build it.</span></h2>
            <p>Open to AI opportunities, collaborations, consulting projects and ideas worth building.</p>
            <div className="contact-actions">
              <a href="mailto:karthibala414@gmail.com" className="primary-button magnetic">Let's work together <span>↗</span></a>
              <a href="https://www.linkedin.com/in/karthiakapeace" target="_blank" rel="noopener noreferrer" className="secondary-button magnetic">LinkedIn <span>↗</span></a>
              <a href="https://github.com/kabalac/" target="_blank" rel="noopener noreferrer" className="secondary-button magnetic">GitHub <span>↗</span></a>
            </div>
          </div>
          <div className="contact-mark" aria-hidden="true"><div /><div /><div /><span>KB</span></div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 Karthi Balasundaram</span>
        <span>AI · AUTOMATION · EDUCATION</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
