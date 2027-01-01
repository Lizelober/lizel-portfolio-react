import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const projects = [
  {
    number: '01',
    type: 'DJANGO APPLICATION',
    name: 'ToolShare',
    tagline: 'Find a tool. Share a tool.',
    description: 'A neighbourhood tool-sharing platform that helps people borrow equipment from one another instead of buying items they only need occasionally.',
    points: ['User registration and authenticated owner / borrower workflows', 'Tool listings with descriptions, categories and photo uploads', 'Search, category filtering and borrowing request workflows'],
    stack: ['Python', 'Django', 'Pillow', 'SQLite', 'PythonAnywhere'],
    live: 'https://lizelgr.pythonanywhere.com',
    code: 'https://github.com/Lizelober/tool-share-app',
    visual: 'toolshare',
  },
  {
    number: '02',
    type: 'DJANGO APPLICATION',
    name: 'Learning Log',
    tagline: 'Keep track of what you learn.',
    description: 'A personal online learning journal that lets users organise subjects into topics and record dated entries as their knowledge develops.',
    points: ['Secure registration and login using Django authentication', 'Create and manage individual learning topics', 'Add, review and edit dated journal entries'],
    stack: ['Python', 'Django', 'django-bootstrap5', 'SQLite', 'PythonAnywhere'],
    live: 'https://lizelg.pythonanywhere.com',
    code: 'https://github.com/Lizelober/django_project_two',
    visual: 'learning',
  },
  {
    number: '03',
    type: 'REACT WEB APPLICATION',
    name: 'Lunch Roulette',
    tagline: 'Let the wheel decide.',
    description: 'A playful React-based lunch decision application that makes choosing where or what to eat more fun. Give the decision-making process a spin.',
    points: ['Interactive React-based user interface', 'Component-based frontend development', 'Deployed application with a separate source repository'],
    stack: ['React', 'JavaScript', 'CSS', 'Netlify'],
    live: 'https://6b36673b657f07fc5377af60--coruscating-biscuit-486ce8.netlify.app/',
    code: 'https://github.com/Lizelober/lunch-roulette',
    visual: 'roulette',
  },
]

const skills = [
  ['01', 'Backend development', 'PHP · Zend Framework · Laminas · Python · Django'],
  ['02', 'Frontend development', 'JavaScript · React · jQuery · HTML5 · CSS3 · AJAX'],
  ['03', 'Databases', 'MySQL · PostgreSQL · SQLite'],
  ['04', 'Development tools', 'Git · GitHub · Bitbucket · PHPStorm · VS Code'],
  ['05', 'Application delivery', 'REST APIs · XML · JSON · Linux · Ubuntu · PythonAnywhere'],
  ['06', 'Working practices', 'Debugging · Production support · Agile development · Continuous learning'],
]

function Header() {
  return <header className="header">
    <a className="brand" href="#top" aria-label="Lizel Graaff home"><span className="brand-mark">LG</span><span>lizel<span className="brand-dot">.</span>dev</span></a>
    <nav aria-label="Main navigation">
      <a href="#about">About</a><a href="#skills">Skills</a><a href="#work">Projects</a>
      <a className="nav-contact" href="#contact">Let's talk <span>↗</span></a>
    </nav>
  </header>
}

function Hero() {
  return <section className="hero section-wrap" id="top">
    <div className="hero-copy">
      <div className="eyebrow"><span className="status-dot"></span> SOFTWARE DEVELOPER <span className="eyebrow-divider">/</span> SOUTH AFRICA</div>
      <h1>Building useful<br/><span className="gradient-text">software.</span><br/>Solving real problems.</h1>
      <p className="hero-intro">I'm Lizel Graaff, a software developer with <strong>11+ years of commercial PHP experience</strong> and a growing portfolio of Python, Django and React applications.</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#work">Explore my work <span>↓</span></a>
        <a className="text-link" href="https://github.com/Lizelober" target="_blank" rel="noreferrer">GitHub profile <span>↗</span></a>
      </div>
      <div className="hero-meta"><span>⌘ Backend & web application development</span><span>◉ Remote-ready · South Africa</span></div>
    </div>
    <div className="hero-art" aria-label="Abstract developer workspace illustration">
      <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
      <div className="code-window">
        <div className="window-bar"><span></span><span></span><span></span><small>developer.profile</small></div>
        <div className="code-lines">
          <div><i>01</i><span className="code-purple">const</span> developer = {'{'}</div>
          <div><i>02</i>&nbsp;&nbsp;focus: <b>"Backend & full stack"</b>,</div>
          <div><i>03</i>&nbsp;&nbsp;experience: <b>"11+ years"</b>,</div>
          <div><i>04</i>&nbsp;&nbsp;languages: [</div>
          <div><i>05</i>&nbsp;&nbsp;&nbsp;&nbsp;<b>"PHP", "Python",</b></div>
          <div><i>06</i>&nbsp;&nbsp;&nbsp;&nbsp;<b>"JavaScript", "SQL"</b></div>
          <div><i>07</i>&nbsp;&nbsp;],</div>
          <div><i>08</i>&nbsp;&nbsp;approach: <b>"Practical & curious"</b></div>
          <div><i>09</i>{'}'};</div>
        </div>
        <div className="window-footer"><span><span className="status-dot"></span> AVAILABLE FOR OPPORTUNITIES</span><span>ZA · UTC+2</span></div>
      </div>
      <div className="float-tag tag-php">PHP <span>⌘</span></div>
      <div className="float-tag tag-python">Python <span>◈</span></div>
      <div className="float-tag tag-react">React <span>◎</span></div>
      <div className="hero-spark">✳</div>
    </div>
    <a className="scroll-cue" href="#about"><span></span> SCROLL TO EXPLORE</a>
  </section>
}

function SectionHeading({index, kicker, title, accent, description}) {
  return <div className="section-heading">
    <div className="section-kicker">{index} <span>/</span> {kicker}</div>
    <h2>{title} <span className="gradient-text">{accent}</span></h2>
    {description && <p>{description}</p>}
  </div>
}

function About() {
  return <section className="content-section section-wrap" id="about">
    <SectionHeading index="01" kicker="ABOUT" title="Experience meets" accent="curiosity." />
    <div className="about-grid">
      <div className="about-main">
        <p className="lead">I bring a strong foundation in commercial software development, backed by a genuine interest in learning new technologies and building applications that make everyday tasks easier.</p>
        <p>My professional development experience has focused on PHP-based web applications, including enterprise and eCommerce environments. My toolkit includes Zend Framework and Laminas, MySQL, JavaScript, jQuery, HTML and CSS.</p>
        <p>Alongside my professional work, I've been developing Python and Django applications. Learning Log and ToolShare demonstrate my work with authentication, relational data, forms, application workflows and deployment. I've also built a React application, Lunch Roulette, adding component-based frontend development to my project experience.</p>
        <p>I value maintainable code, thoughtful problem-solving and understanding the needs behind a feature—not just getting it to work.</p>
        <a className="text-link" href="https://github.com/Lizelober" target="_blank" rel="noreferrer">Explore my code on GitHub <span>↗</span></a>
      </div>
      <div className="stats-grid">
        <div className="stat-card"><strong>11<span>+</span></strong><small>Years commercial<br/>PHP experience</small></div>
        <div className="stat-card"><strong>03</strong><small>Featured<br/>applications</small></div>
        <div className="stat-card stat-wide"><strong>Full stack</strong><small>From data models to user interfaces</small></div>
      </div>
    </div>
  </section>
}

function Skills() {
  return <section className="content-section section-wrap" id="skills">
    <SectionHeading index="02" kicker="TECHNICAL SKILLS" title="Tools of the" accent="trade." description="Technologies used across my professional development experience and independent projects." />
    <div className="skills-grid">
      {skills.map(([num, title, detail]) => <article className="skill-card" key={num}>
        <span className="skill-number">{num}</span><div className="skill-icon">{['⌘','〈/〉','▦','⚙','⇧','◎'][Number(num)-1]}</div>
        <h3>{title}</h3><p>{detail}</p>
      </article>)}
    </div>
    <p className="skills-note">Skills are presented across professional experience and independent learning projects; project-specific technologies are identified in each case study.</p>
  </section>
}

function ProjectVisual({type}) {
  if (type === 'toolshare') return <div className="project-visual tool-visual">
    <div className="mock-top"><b>tool<span>share</span></b><small>COMMUNITY TOOL LIBRARY</small></div>
    <div className="mock-search">⌕ &nbsp; Search tools... <span>Filters +</span></div>
    <div className="tool-tiles"><div><span>🪜</span><b>Extension ladder</b><small>AVAILABLE · LADDERS</small></div><div><span>🔧</span><b>Power drill</b><small>AVAILABLE · POWER TOOLS</small></div><div><span>🌿</span><b>Garden trimmer</b><small>ON LOAN · GARDEN</small></div></div>
  </div>
  if (type === 'learning') return <div className="project-visual learning-visual">
    <div className="learn-sidebar"><b>▦ &nbsp; LEARNING LOG</b><span>Overview</span><span>My topics</span><span>Recent entries</span><small>YOUR SPACE TO GROW</small></div>
    <div className="learn-main"><small>YOUR LEARNING SPACE</small><h4>Keep growing.<br/><em>One entry at a time.</em></h4><div className="topic-row"><span>Python programming</span><b>↗</b></div><div className="topic-row"><span>Web development</span><b>↗</b></div><div className="topic-row"><span>Database concepts</span><b>↗</b></div></div>
  </div>
  return <div className="project-visual roulette-visual">
    <div className="roulette-top">LUNCH ROULETTE <span>LET'S DECIDE</span></div>
    <div className="wheel-wrap"><div className="wheel"><span>🍕</span><span>🥗</span><span>🍔</span><span>🍜</span><span>🌮</span><span>🍣</span></div><div className="wheel-pin">▼</div></div>
    <div className="roulette-caption">WHAT'S FOR LUNCH?</div><div className="roulette-button">SPIN THE WHEEL ↗</div>
  </div>
}

function Projects() {
  return <section className="content-section section-wrap" id="work">
    <SectionHeading index="03" kicker="SELECTED WORK" title="Projects with a" accent="purpose." description="A selection of applications that demonstrate practical problem-solving, backend logic and end-to-end development." />
    <div className="projects-list">
      {projects.map(p => <article className="project-card" key={p.number}>
        <div className="project-preview"><ProjectVisual type={p.visual}/></div>
        <div className="project-info">
          <div className="project-meta"><span>FEATURED PROJECT {p.number}</span><span>{p.type}</span></div>
          <h3>{p.name}</h3><h4>{p.tagline}</h4><p>{p.description}</p>
          <div className="project-highlights"><b>PROJECT HIGHLIGHTS</b><ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul></div>
          <div className="tech-list">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
          <div className="project-links"><a href={p.live} target="_blank" rel="noreferrer">View live app ↗</a><a href={p.code} target="_blank" rel="noreferrer">Source code ↗</a></div>
        </div>
      </article>)}
    </div>
    <div className="more-projects"><div><span className="section-kicker">ALSO EXPLORE</span><h3>JavaScript learning projects</h3><p>Earlier exercises and browser-based experiments completed while studying JavaScript.</p></div><a className="button button-outline" href="https://github.com/Lizelober/portfolio.io" target="_blank" rel="noreferrer">View learning repository ↗</a></div>
  </section>
}

function Contact() {
  return <section className="contact-section section-wrap" id="contact">
    <div className="contact-panel">
      <div className="section-kicker">04 <span>/</span> GET IN TOUCH</div>
      <h2>Let's build something<br/><span className="gradient-text">meaningful.</span></h2>
      <p>Interested in my experience or projects? I'd be happy to connect and discuss software development opportunities.</p>
      <div className="contact-actions"><a className="button button-primary" href="https://github.com/Lizelober" target="_blank" rel="noreferrer">Connect on GitHub ↗</a><a className="text-link" href="https://github.com/Lizelober?tab=repositories" target="_blank" rel="noreferrer">Browse repositories ↗</a></div>
      <div className="contact-decoration">LG<span>.</span></div>
    </div>
  </section>
}

function App() {
  return <><Header/><main><Hero/><About/><Skills/><Projects/><Contact/></main><footer className="footer section-wrap"><a className="brand" href="#top"><span className="brand-mark">LG</span><span>lizel<span className="brand-dot">.</span>dev</span></a><span>Designed & developed with care · 2027</span><a href="#top">Back to top ↑</a></footer></>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
