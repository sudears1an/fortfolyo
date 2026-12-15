import { useEffect, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  Braces,
  Check,
  Code2,
  Download,
  ExternalLink,
  Github,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  X,
  Zap,
} from 'lucide-react';

type Project = {
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  details: string[];
  tags: string[];
  icon: typeof Bot;
  color: string;
  githubUrl: string;
  code: string[];
};

type Skill = {
  name: string;
  level: number;
  note: string;
};

const projects: Project[] = [
  {
    number: '01',
    title: 'LLM destekli akıllı asistan',
    eyebrow: 'Yapay zeka · Yerel inference',
    description:
      'Yerel modelleri günlük akışlara bağlayan, prompt yönetimi ve yanıt işleme katmanlarına odaklanan bir asistan deneyimi.',
    details: ['Python + FastAPI servis katmanı', 'Yerel LLM inference akışı', 'Prompt ve yanıt yönetimi'],
    tags: ['Python', 'FastAPI', 'LLM'],
    icon: Bot,
    color: 'orange',
    githubUrl: 'https://github.com/sudears1an/-btk-e-management',
    code: ['assistant = LocalModel()', 'response = assistant.ask(prompt)', 'return stream(response)'],
  },
  {
    number: '02',
    title: 'Güvenli backend API',
    eyebrow: 'Backend · Güvenlik odaklı',
    description:
      'Modern HTTP güvenlik katmanlarıyla güçlendirilmiş, bakımı kolay ve güvenilir REST API mimarisi.',
    details: ['Express.js ve Helmet.js', 'XSS ve CSP korumaları', 'Middleware mimarisi'],
    tags: ['Node.js', 'Express', 'Security'],
    icon: ShieldCheck,
    color: 'pink',
    githubUrl: 'https://github.com/sudears1an/Node.js-Projesi-Secure-API-Gateway-Web-Security-focus-',
    code: ['app.use(helmet())', 'app.use(securityHeaders)', 'app.listen(securePort)'],
  },
  {
    number: '03',
    title: 'Gerçek zamanlı görev planlayıcı',
    eyebrow: 'Algoritmalar · Veri yapıları',
    description:
      'Öncelik tabanlı görev yönetimini algoritmik olarak simüle eden ve performansı görünür kılan bir çalışma.',
    details: ['Min-Heap, Stack, Linked List', 'EDF ve Aging algoritmaları', 'Zaman karmaşıklığı analizi'],
    tags: ['Java', 'Algorithms', 'Data structures'],
    icon: Layers3,
    color: 'yellow',
    githubUrl: 'https://github.com/sudears1an/IsletimSistemleri_TaskManager',
    code: ['queue.add(task)', 'scheduler.run(EDF)', 'metrics.compare()'],
  },
  {
    number: '04',
    title: 'OOP tabanlı maaş yönetimi',
    eyebrow: 'Yazılım mimarisi · C#',
    description:
      'Farklı personel tiplerini tek bir sürdürülebilir modelde buluşturan katmanlı maaş ve prim hesaplama sistemi.',
    details: ['Encapsulation ve inheritance', 'Abstraction ile esnek model', 'Katmanlı kod yapısı'],
    tags: ['C#', '.NET', 'OOP'],
    icon: Braces,
    color: 'blue',
    githubUrl: 'https://github.com/sudears1an/Salary-Calculation-System-OOP',
    code: ['var payroll = new Payroll()', 'payroll.Calculate(employee)', 'report.Export()'],
  },
];

const skills: Skill[] = [
  { name: 'Python', level: 88, note: 'AI · FastAPI · Veri' },
  { name: 'Java', level: 82, note: 'OOP · Algoritmalar' },
  { name: 'C# / .NET', level: 76, note: 'Mimari · Backend' },
  { name: 'Node.js', level: 80, note: 'REST · Express' },
];

const certifications = [
  { year: '2026', title: 'Büyük Dil Modelleri ile Uygulama Geliştirme', meta: 'BTK Akademi · 42 saat · Başarı sertifikası' },
  { year: '2026', title: 'Huawei SDN Data Science Bootcamp', meta: 'Huawei · 4 hafta' },
  { year: '2026', title: 'Generative AI Mastery', meta: 'HP / edX · Game development' },
  { year: '2026', title: 'Otomotiv Yaz Kampı', meta: 'Başarı sertifikası · 15 saat · 12 oturum' },
];

function App() {
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    setPointer({ x: event.clientX, y: event.clientY });
  };

  const active = projects[activeProject];
  const ActiveIcon = active.icon;
  const glowStyle = {
    '--pointer-x': `${pointer.x}px`,
    '--pointer-y': `${pointer.y}px`,
  } as CSSProperties;

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={`site-shell ${isDark ? 'theme-dark' : 'theme-light'}`} style={glowStyle} onPointerMove={handlePointerMove}>
      <div className="cursor-glow" aria-hidden="true" />
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Sude Arslan ana sayfa">
          <span className="brand-mark">SA</span>
          <span className="brand-label">Sude Arslan<span>.</span></span>
        </a>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Ana menü">
          <a href="#about" onClick={closeMenu}>Hakkımda</a>
          <a href="#work" onClick={closeMenu}>Projeler</a>
          <a href="#skills" onClick={closeMenu}>Yetenekler</a>
          <a href="#contact" onClick={closeMenu}>İletişim</a>
        </nav>
        <div className="header-actions">
          <a className="header-cv" href="/Sude_Arslan_CV_Guncel_2026_(1).pdf" download>
            CV <Download size={14} strokeWidth={1.8} />
          </a>
          <button className="theme-toggle" onClick={() => setIsDark((current) => !current)} aria-label={isDark ? 'Açık temaya geç' : 'Koyu temaya geç'}>
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="menu-toggle" onClick={() => setMenuOpen((current) => !current)} aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow reveal"><span className="eyebrow-dot" /> Bilgisayar mühendisliği öğrencisi · İzmir</div>
            <h1 className="hero-title reveal reveal-delay-1">Fikirleri, <em>çalışan</em><br />sistemlere dönüştürüyorum<span className="title-dot">.</span></h1>
            <p className="hero-text reveal reveal-delay-2">Backend geliştirme, veri yapıları ve üretken yapay zeka arasında gezinen; güvenilir ürünler tasarlamayı seven bir mühendis adayıyım.</p>
            <div className="hero-actions reveal reveal-delay-3">
              <a className="button button-primary" href="#work">Çalışmalarımı keşfet <ArrowDown size={16} /></a>
              <a className="text-link" href="mailto:sudearslan777@gmail.com">Birlikte konuşalım <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-meta reveal reveal-delay-4">
              <span><MapPin size={14} /> İzmir, Türkiye</span>
              <span className="meta-divider" />
              <span><Zap size={14} /> Şu an öğreniyor</span>
            </div>
          </div>

          <div className="hero-art reveal reveal-delay-2" aria-label="Soyut 3D sistem görselleştirmesi" role="img">
            <div className="art-label art-label-top">systems / 2026</div>
            <div className="orbital orbital-one" />
            <div className="orbital orbital-two" />
            <div className="orbital orbital-three" />
            <div className="hero-core">
              <div className="core-grid" />
              <div className="core-light" />
              <span className="core-symbol">{`{ }`}</span>
            </div>
            <div className="art-chip chip-one"><Code2 size={14} /> build / iterate</div>
            <div className="art-chip chip-two"><span /> secure by design</div>
            <div className="signal-panel"><span className="panel-kicker">LIVE INPUT</span><strong>creative / systems</strong><div className="panel-bars"><i /><i /><i /><i /><i /></div></div>
            <div className="signal-scan" />
            <div className="art-axis axis-x" /><div className="art-axis axis-y" />
            <div className="art-label art-label-bottom">x 04.18 / y 09.26</div>
          </div>
        </section>

        <div className="ticker" aria-label="Odak alanları">
          <div className="ticker-track">
            <span>BACKEND DEVELOPMENT</span><i>✦</i><span>DATA STRUCTURES</span><i>✦</i><span>GENERATIVE AI</span><i>✦</i><span>SOFTWARE QUALITY</span><i>✦</i><span>BACKEND DEVELOPMENT</span><i>✦</i><span>DATA STRUCTURES</span><i>✦</i><span>GENERATIVE AI</span><i>✦</i><span>SOFTWARE QUALITY</span><i>✦</i>
          </div>
        </div>

        <section id="about" className="section-wrap content-section about-section">
          <div className="section-heading reveal">
            <span className="section-number">01 /</span>
            <h2>Merakla başlar,<br /><em>özenle</em> inşa ederim.</h2>
          </div>
          <div className="about-grid">
            <div className="about-intro reveal">
              <p className="lead-copy">Kod benim için yalnızca bir çıktı değil; bir fikri güvenilir, anlaşılır ve sürdürülebilir hale getiren düşünme biçimi.</p>
              <p>Bilgisayar Mühendisliği eğitimim boyunca backend geliştirme, nesne yönelimli programlama ve algoritmalar üzerine çalıştım. Son dönemde odağımı üretken yapay zeka, veri analitiği ve yazılım kalitesine doğru genişletiyorum.</p>
              <p>Yeni bir teknolojiyi öğrenirken önce “neden?” sorusunu soruyor, sonra onu gerçek bir problem üzerinde deniyorum. Bu yaklaşım, küçük detayların büyük resmi güçlendirdiğine inanmamı sağlıyor.</p>
              <a className="text-link" href="https://github.com/sudears1an" target="_blank" rel="noreferrer">GitHub profilime göz at <ExternalLink size={15} /></a>
            </div>
            <div className="about-facts reveal reveal-delay-1">
              <div className="fact-card fact-card-highlight"><span className="fact-label">Eğitim</span><strong>Bilgisayar<br />Mühendisliği</strong><span className="fact-meta">Tekirdağ Namık Kemal Üniversitesi<br />2023 — devam ediyor</span></div>
              <div className="fact-card"><span className="fact-label">GPA</span><strong>3.24<span className="fact-suffix"> / 4.00</span></strong><span className="fact-meta">Mühendislik Fakültesi</span></div>
              <div className="fact-card"><span className="fact-label">Konum</span><strong>İzmir<span className="fact-suffix">, TR</span></strong><span className="fact-meta">Uzaktan çalışmaya açık</span></div>
            </div>
          </div>
        </section>

        <section id="work" className="section-wrap content-section work-section">
          <div className="section-heading heading-row reveal">
            <div><span className="section-number">02 /</span><h2>Seçilmiş<br /><em>çalışmalar.</em></h2></div>
            <p className="heading-note">Her proje, yeni bir problemi<br />daha iyi anlama biçimim.</p>
          </div>
          <div className="project-layout">
            <div className="project-list" role="tablist" aria-label="Projeler">
              {projects.map((project, index) => {
                const ProjectIcon = project.icon;
                return (
                  <button className={`project-tab ${activeProject === index ? 'is-active' : ''}`} key={project.number} onClick={() => setActiveProject(index)} role="tab" aria-selected={activeProject === index}>
                    <span className="project-index">{project.number}</span>
                    <span className="project-tab-copy"><span className="project-tab-title">{project.title}</span><span className="project-tab-meta">{project.eyebrow}</span></span>
                    <ProjectIcon className="project-tab-icon" size={20} strokeWidth={1.5} />
                    <ArrowUpRight className="project-tab-arrow" size={18} />
                  </button>
                );
              })}
            </div>
            <article className={`project-feature feature-${active.color}`}>
              <div className="feature-topline"><span>FEATURED PROJECT / {active.number}</span><ActiveIcon size={18} /></div>
              <div className="feature-visual">
                <div className="feature-noise" />
                <div className="feature-sphere"><div /><div /><div /></div>
                <div className="feature-code">{active.code.map((line) => <span key={line}>{line}</span>)}</div>
                <span className="feature-status"><span /> local / stable</span>
              </div>
              <div className="feature-copy"><span className="feature-eyebrow">{active.eyebrow}</span><h3>{active.title}</h3><p>{active.description}</p><ul>{active.details.map((detail) => <li key={detail}><Check size={14} /> {detail}</li>)}</ul><div className="tag-list">{active.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="project-github" href={active.githubUrl} target="_blank" rel="noreferrer"><Github size={15} /> GitHub’da incele <ArrowUpRight size={15} /></a></div>
            </article>
          </div>
        </section>

        <section id="skills" className="section-wrap content-section skills-section">
          <div className="section-heading reveal"><span className="section-number">03 /</span><h2>Araçlarım,<br /><em>düşünme biçimim.</em></h2></div>
          <div className="skills-layout">
            <div className="skills-intro reveal"><div className="skills-icon"><Terminal size={22} /></div><p className="lead-copy">Sağlam temelleri, merak ettiğim yeni katmanlarla birleştiriyorum.</p><p>Temel programlama dillerinden API tasarımına; veri yapılarından yapay zeka uygulamalarına kadar farklı katmanlarda üretmeyi seviyorum.</p><div className="skill-cloud"><span>REST API</span><span>SQL</span><span>Git</span><span>Postman</span><span>NLP</span><span>Pandas</span></div></div>
            <div className="skill-bars reveal reveal-delay-1">{skills.map((skill, index) => <div className="skill-row" key={skill.name}><div className="skill-label"><span>0{index + 1}</span><strong>{skill.name}</strong><small>{skill.note}</small><b>{skill.level}%</b></div><div className="skill-track"><div className="skill-progress" style={{ width: `${skill.level}%` }} /></div></div>)}</div>
          </div>
        </section>

        <section className="section-wrap content-section journey-section">
          <div className="journey-header reveal"><div><span className="section-number">04 /</span><h2>Öğrenme <em>izleri.</em></h2></div><Sparkles size={24} /></div>
          <div className="timeline">{certifications.map((item, index) => <div className="timeline-item reveal" style={{ '--item-delay': `${index * 80}ms` } as CSSProperties} key={item.title}><span className="timeline-year">{item.year}</span><div className="timeline-dot" /><div className="timeline-copy"><h3>{item.title}</h3><p>{item.meta}</p></div></div>)}</div>
        </section>

        <section id="contact" className="contact-section section-wrap reveal">
          <div className="contact-orbit orbit-a" /><div className="contact-orbit orbit-b" />
          <div className="contact-content"><span className="section-number">05 / İLETİŞİM</span><h2>Bir fikrin mi var?<br /><em>Konuşalım.</em></h2><p>Yeni bir proje, staj fırsatı ya da sadece teknoloji üzerine iyi bir sohbet için buradayım.</p><a className="button button-light" href="mailto:sudearslan777@gmail.com">sudearslan777@gmail.com <ArrowUpRight size={17} /></a></div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><div className="footer-brand"><span className="brand-mark">SA</span><span>© 2026 Sude Arslan</span></div><div className="footer-links"><a href="https://github.com/sudears1an" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a><a href="https://www.linkedin.com/in/sude-arslan-/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a><a href="mailto:sudearslan777@gmail.com"><Mail size={16} /> E-posta</a></div><span className="footer-note">Built with curiosity<span className="footer-star">✦</span></span></footer>
    </div>
  );
}

export default App;
