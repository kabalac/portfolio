import "./App.css";

function App() {
  return (
    <div className="app">

      {/* =====================================================
          NAVIGATION
      ===================================================== */}

      <nav className="navbar">

        <div className="brand">
          <span className="brand-mark">KB</span>
          <span className="brand-name">Karthi Balasundaram</span>
        </div>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Work</a>
          <a href="#research">Research</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="nav-button" href="#contact">
          Let's Connect
        </a>

      </nav>


      {/* =====================================================
          HERO
      ===================================================== */}

      <main className="hero">

        <div className="hero-glow glow-one"></div>
        <div className="hero-glow glow-two"></div>

        <div className="hero-content">

          <p className="eyebrow">
            AI ENGINEER · EDUCATOR · BUILDER
          </p>

          <h1>
            I build <span>intelligent</span>
            <br />
            systems that matter.
          </h1>

          <p className="hero-description">
            I'm Karthi Balasundaram — an AI-focused engineer and
            educator building practical solutions with Artificial
            Intelligence, Deep Learning, LLMs, RAG and Agentic AI.
          </p>

          <div className="hero-buttons">

            <a href="#work" className="primary-button">
              Explore My Work
              <span>↗</span>
            </a>

            <a href="#contact" className="secondary-button">
              Let's Connect
            </a>

          </div>

          <div className="hero-tags">
            <span>Artificial Intelligence</span>
            <span>Deep Learning</span>
            <span>LLMs & RAG</span>
            <span>Agentic AI</span>
            <span>Automation</span>
          </div>

          <p className="hero-note">
            Turning AI research and ideas into practical products.
          </p>

        </div>


        {/* AI ORBIT */}

        <div className="ai-orbit">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orbit-core"></div>
        </div>

      </main>


      {/* =====================================================
          WHAT I BUILD
      ===================================================== */}

      <section id="about" className="about-section">

        <div className="about-intro">

          <p className="eyebrow">A LITTLE ABOUT ME</p>

          <h2>
            Engineer by mindset.
            <br />
            <span>Educator by passion.</span>
          </h2>

          <p className="about-description">
            I'm Karthi Balasundaram, an AI-focused engineer and educator
            passionate about turning emerging AI technologies into
            practical, meaningful solutions.
          </p>

          <p className="about-description">
            My work sits at the intersection of Artificial Intelligence,
            Deep Learning, LLMs, RAG, Agentic AI and automation — while
            my teaching and research keep me constantly exploring
            what comes next.
          </p>

        </div>


        <div className="about-highlights">

          <div className="about-highlight">
            <span>01</span>
            <div>
              <h3>Build</h3>
              <p>
                Practical AI systems and intelligent workflows
                that solve real problems.
              </p>
            </div>
          </div>


          <div className="about-highlight">
            <span>02</span>
            <div>
              <h3>Teach</h3>
              <p>
                Making AI and deep learning concepts easier to
                understand through practical learning.
              </p>
            </div>
          </div>


          <div className="about-highlight">
            <span>03</span>
            <div>
              <h3>Research</h3>
              <p>
                Exploring how AI can contribute to meaningful
                research and real-world challenges.
              </p>
            </div>
          </div>

        </div>

      </section>


      {/* =====================================================
          SKILLS / TECH STACK
      ===================================================== */}

      <section id="skills" className="skills-section">

        <div className="section-heading">

          <p>TECH STACK</p>

          <h2>
            Skills & <span>Technologies.</span>
          </h2>

          <p className="section-description">
            A comprehensive overview of my technical expertise, specialized in
            artificial intelligence, intelligent systems, and modern software development.
          </p>

        </div>


        <div className="skills-grid">

          {/* AI & ML */}
          <div className="skills-card">
            <div className="skills-card-header">
              <span className="skills-icon">✦</span>
              <h3>AI & ML</h3>
            </div>
            <div className="skills-list">
              <span>Python</span>
              <span>PyTorch</span>
              <span>TensorFlow</span>
              <span>Scikit-Learn</span>
              <span>Deep Learning</span>
              <span>Computer Vision</span>
              <span>Natural Language Processing (NLP)</span>
            </div>
          </div>

          {/* Generative AI */}
          <div className="skills-card">
            <div className="skills-card-header">
              <span className="skills-icon">◈</span>
              <h3>Generative AI</h3>
            </div>
            <div className="skills-list">
              <span>LLMs (OpenAI, Claude, Llama)</span>
              <span>Retrieval-Augmented Generation (RAG)</span>
              <span>Agentic AI & AI Agents</span>
              <span>LangChain & LlamaIndex</span>
              <span>Prompt Engineering</span>
              <span>Vector Databases (Chroma, Pinecone)</span>
            </div>
          </div>

          {/* Development */}
          <div className="skills-card">
            <div className="skills-card-header">
              <span className="skills-icon">⌁</span>
              <h3>Development</h3>
            </div>
            <div className="skills-list">
              <span>JavaScript / TypeScript</span>
              <span>React</span>
              <span>Node.js</span>
              <span>FastAPI</span>
              <span>Flask</span>
              <span>Docker</span>
              <span>Git & GitHub</span>
              <span>REST APIs</span>
            </div>
          </div>

          {/* Data & AI Infrastructure */}
          <div className="skills-card">
            <div className="skills-card-header">
              <span className="skills-icon">⚡</span>
              <h3>Data & AI Infrastructure</h3>
            </div>
            <div className="skills-list">
              <span>SQL & NoSQL</span>
              <span>MLOps</span>
              <span>AWS Cloud</span>
              <span>Hugging Face Ecosystem</span>
              <span>Weights & Biases</span>
              <span>Apache Spark & Pandas</span>
              <span>CI/CD Workflows</span>
            </div>
          </div>

        </div>

      </section>


      {/* =====================================================
          SELECTED WORK
      ===================================================== */}

      <section id="work" className="build-section">

        <div className="section-heading">

          <p>SELECTED WORK</p>

          <h2>
            Things I've <span>built.</span>
          </h2>

          <p className="section-description">
            A selection of AI systems, automation workflows and
            practical projects built to solve real problems.
          </p>

        </div>


        <div className="build-grid">


          {/* =================================================
              PROJECT 01
          ================================================= */}

          <div className="build-card">

            <div className="card-number">01</div>

            <div className="card-icon">◉</div>

            <h3>University AI Assistant</h3>

            <p>
              An AI-powered university knowledge assistant that
              combines retrieval-augmented generation with
              institutional documents and web information.
            </p>

            <div className="card-tags">
              <span>RAG</span>
              <span>FastAPI</span>
              <span>LLMs</span>
              <span>Python</span>
            </div>

            <div className="hero-buttons">
              <a
                href="https://github.com/kabalac/AIFIP-KarthiBS-ISE-UniversityAssistantRAG"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button"
              >
                View Project ↗
              </a>
            </div>

          </div>


          {/* =================================================
              PROJECT 02
          ================================================= */}

          <div className="build-card">

            <div className="card-number">02</div>

            <div className="card-icon">⌘</div>

            <h3>PrinciFlow AI</h3>

            <p>
              An AI-focused workflow concept designed to streamline
              communication, action management and follow-up using
              intelligent automation.
            </p>

            <div className="card-tags">
              <span>Agentic AI</span>
              <span>Automation</span>
              <span>Workflows</span>
            </div>

            <div className="hero-buttons">
              <a href="#" className="secondary-button">
                View Project ↗
              </a>
            </div>

          </div>


          {/* =================================================
              PROJECT 03
          ================================================= */}

          <div className="build-card">

            <div className="card-number">03</div>

            <div className="card-icon">✧</div>

            <h3>AI Research Projects</h3>

            <p>
              Exploring practical applications of artificial
              intelligence, deep learning, anomaly detection,
              NLP and intelligent systems through research.
            </p>

            <div className="card-tags">
              <span>Deep Learning</span>
              <span>NLP</span>
              <span>Research</span>
            </div>

            <div className="hero-buttons">
              <a href="#research" className="secondary-button">
                Explore Research ↗
              </a>
            </div>

          </div>


          {/* =================================================
              PROJECT 04
          ================================================= */}

          <div className="build-card">

            <div className="card-number">04</div>

            <div className="card-icon">⚡</div>

            <h3>AI Automation</h3>

            <p>
              Practical AI workflows designed to reduce repetitive
              work, connect tools and turn manual processes into
              intelligent automated systems.
            </p>

            <div className="card-tags">
              <span>AI Automation</span>
              <span>Agents</span>
              <span>APIs</span>
            </div>

            <div className="hero-buttons">
              <a href="#contact" className="secondary-button">
                Let's Build ↗
              </a>
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          RESEARCH
      ===================================================== */}

      <section id="research" className="research-section">

        <div className="section-heading">

          <p>CURRENT RESEARCH</p>

          <h2>
            Exploring <span>AI for healthcare.</span>
          </h2>

          <p className="section-description">
            Currently exploring how artificial intelligence and deep
            learning can be applied to Alzheimer's disease and bipolar
            disorder research, with a focus on practical approaches
            for intelligent analysis.
          </p>

        </div>

        <div className="research-grid">

          {/* RESEARCH 01 */}

          <div className="research-card">

            <div className="card-number">01</div>

            <div className="card-icon">◌</div>

            <h3>AI for Alzheimer's Disease</h3>

            <p>
              Exploring AI and deep learning approaches for
              intelligent analysis and potential early detection
              in Alzheimer's disease research.
            </p>

            <div className="card-tags">
              <span>AI</span>
              <span>Deep Learning</span>
              <span>Medical AI</span>
            </div>

          </div>


          {/* RESEARCH 02 */}

          <div className="research-card">

            <div className="card-number">02</div>

            <div className="card-icon">◇</div>

            <h3>AI for Bipolar Disorder</h3>

            <p>
              Exploring potential applications of artificial
              intelligence and deep learning for analysis and
              research related to bipolar disorder.
            </p>

            <div className="card-tags">
              <span>AI</span>
              <span>Deep Learning</span>
              <span>Healthcare AI</span>
            </div>

          </div>

        </div>
      </section>

      {/* =====================================================
          CONTACT
      ===================================================== */}
      <section id="contact" className="contact-section">

        <div className="contact-content">

          <p className="eyebrow">LET'S CONNECT</p>

          <h2>
            Let's build something
            <span> intelligent.</span>
          </h2>

          <p className="contact-description">
            Open to AI opportunities, collaborations, consulting projects and ideas worth building.
          </p>

          <div className="contact-actions">

            <a
              href="mailto:karthibala414@gmail.com"
              className="primary-button"
            >
              Let's Work Together ↗
            </a>

            <a
              href="https://www.linkedin.com/in/karthiakapeace"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/kabalac/"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              GitHub ↗
            </a>

          </div>

        </div>

        <div className="contact-orbit">

          <div className="contact-orbit-ring ring-one"></div>

          <div className="contact-orbit-ring ring-two"></div>

          <div className="contact-orbit-core"></div>

        </div>

      </section>

    </div>
  );
}

export default App;