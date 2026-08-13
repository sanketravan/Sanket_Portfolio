import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Route, Switch, useLocation } from 'wouter';
import {
  ArrowDown, ArrowUpRight, BarChart3, BrainCircuit, Check, CircleHelp, Download,
  Copy, ExternalLink, FileText, Github, Globe2, Layers3, Linkedin, Mail, MapPin, Menu,
  Moon, Network, Phone, Search, Send, SlidersHorizontal, Sun, Target, Terminal, X, Zap,
} from 'lucide-react';
import { track } from './analytics';
import { education, isVerifiedUrl, navItems, siteConfig, skillGroups, timeline } from './data/site';
import { experience } from './data/experience';
import { projects, type Project } from './data/projects';

type Theme = 'light' | 'dark' | 'system';
const projectFilters = ['All', 'Featured', 'Machine Learning', 'Data Science', 'NLP', 'Deep Learning', 'Computer Vision', 'Generative AI', 'Web Development', 'Cloud / DevOps', 'Recommendation Systems', 'Python'];
const iconFor = (name: string) => {
  if (name.includes('Data')) return <BarChart3 size={21} strokeWidth={1.7} />;
  if (name.includes('Python')) return <Terminal size={21} strokeWidth={1.7} />;
  if (name.includes('Machine')) return <BrainCircuit size={21} strokeWidth={1.7} />;
  return <Network size={21} strokeWidth={1.7} />;
};

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('sanket-theme') as Theme) || 'system');
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => root.classList.toggle('dark', theme === 'dark' || (theme === 'system' && media.matches));
    apply(); localStorage.setItem('sanket-theme', theme); media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [theme]);
  return { theme, setTheme };
}

function ThemeButton({ theme, setTheme }: { theme: Theme; setTheme: (theme: Theme) => void }) {
  const next: Theme = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light';
  const label = theme === 'light' ? 'Light theme' : theme === 'dark' ? 'Dark theme' : 'System theme';
  return <button className="icon-btn" data-testid="button-theme-toggle" aria-label={`${label}. Switch to ${next} theme`} title={`${label} · next: ${next}`} onClick={() => setTheme(next)}>
    {theme === 'light' ? <Sun size={16} /> : theme === 'dark' ? <Moon size={16} /> : <SlidersHorizontal size={16} />}
  </button>;
}

function ResumeActions({ compact = false }: { compact?: boolean }) {
  return <div className="hero-cta">
    <a className={`btn btn-primary ${compact ? 'btn-sm' : ''}`} data-testid="link-download-resume" href={siteConfig.resumePath} download={siteConfig.resumeFileName} onClick={() => track('resume_download')}><Download size={15} /> Download Resume</a>
    <a className={`btn btn-outline ${compact ? 'btn-sm' : ''}`} data-testid="link-view-resume" href={siteConfig.resumePath} target="_blank" rel="noreferrer" onClick={() => track('resume_view')}><FileText size={15} /> View Resume</a>
  </div>;
}

function ExternalProfile({ kind, compact = false }: { kind: 'github' | 'linkedin'; compact?: boolean }) {
  const url = kind === 'github' ? siteConfig.githubUrl : siteConfig.linkedinUrl;
  const verified = isVerifiedUrl(url); const Icon = kind === 'github' ? Github : Linkedin; const label = kind === 'github' ? 'GitHub' : 'LinkedIn';
  if (!verified) return <button className={`btn btn-outline ${compact ? 'btn-sm' : ''}`} disabled title="Link not configured" data-testid={`button-${kind}-unavailable`}><Icon size={15} /> {label} unavailable</button>;
  return <a className={`btn btn-outline ${compact ? 'btn-sm' : ''}`} data-testid={`link-${kind}`} href={url} target="_blank" rel="noreferrer" onClick={() => track(`${kind}_click`)}><Icon size={15} /> {label}</a>;
}

function Nav({ openQuickView }: { openQuickView: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false); const { theme, setTheme } = useTheme();
  const jump = () => setMobileOpen(false);
  return <>
    <header className="nav" data-testid="navigation">
      <a className="brand" href="#home" data-testid="link-brand" onClick={jump}><span className="brand-mark">SR</span><span>Sanket Ravan</span></a>
      <nav className="nav-links" aria-label="Primary navigation">{navItems.map(([label, href]) => <a className="nav-link" key={href} href={href} data-testid={`link-nav-${label.toLowerCase()}`}>{label}</a>)}</nav>
      <div className="nav-actions">
        <button className="btn btn-primary btn-sm" data-testid="button-quick-view-nav" onClick={openQuickView}><Zap size={14} /> Quick view</button>
        <a className="icon-btn" aria-label="Open GitHub profile" data-testid="link-github-nav" href={siteConfig.githubUrl} target="_blank" rel="noreferrer" onClick={() => track('github_click')}><Github size={16} /></a>
        <ExternalProfile kind="linkedin" compact /><ThemeButton theme={theme} setTheme={setTheme} />
        <button className="menu-btn" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} data-testid="button-mobile-menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={19} /> : <Menu size={19} />}</button>
      </div>
    </header>
    {mobileOpen && <nav className="mobile-panel" aria-label="Mobile navigation">{navItems.map(([label, href]) => <a href={href} onClick={jump} key={href} data-testid={`link-mobile-${label.toLowerCase()}`}>{label}</a>)}<button className="btn btn-primary" onClick={() => { openQuickView(); setMobileOpen(false); }}><Zap size={15} /> Recruiter quick view</button></nav>}
  </>;
}

function Hero({ openQuickView }: { openQuickView: () => void }) {
  return <section className="hero" id="home"><div className="container hero-grid"><div className="reveal">
    <div className="availability"><i /> {siteConfig.availabilityText}</div><h1>Sanket <span>Ravan.</span></h1><div className="hero-role">Data Science Engineer <span className="accent">|</span> Python Developer</div>
    <p className="hero-copy">{siteConfig.summary}</p><div className="hero-pills">{['Machine Learning', 'Data Analytics', 'Python', 'SQL', 'NLP'].map(item => <span className="pill" key={item}><span className="accent">◆</span>{item}</span>)}</div>
    <div className="hero-cta"><a className="btn btn-primary" data-testid="button-hero-download" href={siteConfig.resumePath} download={siteConfig.resumeFileName} onClick={() => track('resume_download')}><Download size={16} /> Download Resume</a><a className="btn btn-outline" data-testid="button-hero-view-resume" href={siteConfig.resumePath} target="_blank" rel="noreferrer" onClick={() => track('resume_view')}><FileText size={16} /> View Resume</a><a className="btn btn-quiet" href="#projects" data-testid="button-view-projects">View Projects <ArrowDown size={16} /></a><button className="btn btn-outline" onClick={openQuickView} data-testid="button-quick-view-hero"><Zap size={15} /> Recruiter quick view</button></div>
    <div className="hero-links"><ExternalProfile kind="github" /><ExternalProfile kind="linkedin" /></div>
  </div><div className="hero-visual reveal reveal-delay" aria-label="Portrait of Sanket Ravan"><div className="data-orbit" /><div className="profile-card"><img className="profile-photo" src={siteConfig.profileImagePath} alt="Portrait of Sanket Ravan" /></div><div className="hero-code"><b>profile.json</b><br />{'{'}<br />&nbsp;&nbsp;<em>"focus"</em>: "applied ML",<br />&nbsp;&nbsp;<em>"base"</em>: "Python",<br />&nbsp;&nbsp;<em>"location"</em>: "Kolhapur"<br />{'}'}</div></div></div><div className="scroll-cue">Scroll to explore <ArrowDown size={13} /></div></section>;
}

function About() {
  const highlights = [{ title: 'Data Science', text: 'Machine Learning, Data Analysis and predictive modeling' }, { title: 'Python', text: 'Python development and data science workflows' }, { title: 'Machine Learning', text: 'Scikit-learn, XGBoost and deep learning' }, { title: 'NLP', text: 'Text processing and NLP-based classification' }];
  return <section className="section" id="about"><div className="container"><div className="split-heading"><div><h2 className="section-title">Practical curiosity, grounded in data.</h2></div><p className="section-intro">{siteConfig.summary}</p></div><div className="highlight-grid">{highlights.map(item => <article className="highlight-card" key={item.title}><div className="highlight-icon">{iconFor(item.title)}</div><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></div></section>;
}

function RecruiterQuickView({ onClose }: { onClose: () => void }) {
  return <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}><section className="modal" role="dialog" tabIndex={-1} aria-modal="true" aria-labelledby="quick-title" data-testid="modal-quick-view"><button className="icon-btn modal-close" aria-label="Close recruiter quick view" data-testid="button-close-quick-view" onClick={onClose}><X size={17} /></button><div className="eyebrow">Recruiter quick view / 30 sec scan</div><h2 id="quick-title">Sanket Ravan</h2><p className="accent">Data Science Engineer / Python Developer</p><div className="quick-list" style={{ marginTop: 27 }}><div><label>Education</label><strong>B.Tech CSE — Data Science</strong></div><div><label>Experience</label><strong>IIT Bombay EdTech · Softron Pvt Ltd</strong></div><div><label>Core skills</label><div className="quick-skills">{['Python', 'Machine Learning', 'SQL', 'Data Analytics', 'NLP', 'Deep Learning'].map(skill => <span key={skill}>{skill}</span>)}</div></div><div><label>Featured projects</label><strong>IITB · Fake Reviews · Customer Segmentation · Book Recommendation</strong></div></div><div className="modal-actions"><ResumeActions compact /><ExternalProfile kind="github" compact /><ExternalProfile kind="linkedin" compact /><a className="btn btn-quiet btn-sm" href="#contact" onClick={onClose}><Mail size={14} /> Contact me</a></div></section></div>;
}

function Skills({ highlighted, onHighlight }: { highlighted: string; onHighlight: (value: string) => void }) {
  return <section className="section section-tight" id="skills"><div className="container"><div className="skill-layout"><div><h2 className="section-title">A stack for turning messy questions into useful systems.</h2><p className="section-intro">Technology badges, not inflated percentages. Select a technology from experience to trace it here.</p><div style={{ marginTop: 25 }}><a className="text-link" href="#experience">See experience <ArrowUpRight size={14} /></a></div></div><div className="skill-map"><svg viewBox="0 0 430 380" aria-label="Data science profile visualization"><circle cx="215" cy="190" r="155" /><circle cx="215" cy="190" r="108" /><circle cx="215" cy="190" r="58" /><line x1="215" y1="35" x2="215" y2="345" /><line x1="60" y1="190" x2="370" y2="190" /><polygon points="215,58 316,140 287,265 173,300 100,205 130,109" /><text x="192" y="18">Python</text><text x="330" y="128">ML</text><text x="309" y="290">NLP</text><text x="140" y="342">Vision</text><text x="56" y="235">Cloud</text></svg><div className="skill-center">Data<br />Science<br />Profile</div></div></div><div className="skill-categories">{skillGroups.map(group => <div className="skill-category" key={group.name}><h3>{group.name}</h3><div className="skill-list">{group.items.map(skill => <button className={`skill-badge ${highlighted === skill ? 'is-highlighted' : ''}`} key={skill} onClick={() => onHighlight(highlighted === skill ? '' : skill)} data-testid={`button-skill-${skill.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`}>{skill}</button>)}</div></div>)}</div></div></section>;
}

function Experience({ highlighted, onHighlight }: { highlighted: string; onHighlight: (value: string) => void }) {
  return <section className="section" id="experience"><div className="container"><div className="split-heading"><div><h2 className="section-title">Where analysis meets implementation.</h2></div><p className="section-intro">Tap a technology to highlight the matching skill in the stack above.</p></div><div className="experience-wrap">{experience.map(item => <article className="experience-card" key={item.id}><div className="experience-top"><div><h3>{item.company}</h3><h4>{item.role}</h4></div><div className="experience-date">{item.dates}<br />{item.location}</div></div><p>{item.description}</p><div className="tech-row">{item.technologies.map(tech => <button className={`tech-chip ${highlighted === tech ? 'is-active' : ''}`} key={tech} onClick={() => { onHighlight(tech); document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }); }} data-testid={`button-experience-tech-${tech.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`}>{tech}</button>)}</div>{item.badge && <span className="internship-badge">{item.badge}</span>}</article>)}</div><div className="career-strip">{timeline.map(item => <div className="career-item" key={item.year}><time>{item.year}</time><strong>{item.title}</strong><span>{item.detail}</span></div>)}</div></div></section>;
}

function ProjectVisual({ project }: { project: Project }) {
  return <div className="project-visual"><span className="visual-label">Media placeholder · {project.slug}</span><span className="visual-glyph">{project.categories[0]?.includes('Web') ? <Globe2 size={21} /> : project.categories[0]?.includes('Vision') ? <Target size={21} /> : <Layers3 size={21} />}</span></div>;
}

function ProjectCard({ project, onCaseStudy, large = false }: { project: Project; onCaseStudy: (project: Project) => void; large?: boolean }) {
  return <article className={`project-card ${large ? 'large' : ''}`} data-testid={`card-project-${project.id}`}><ProjectVisual project={project} /><div className="project-meta"><span className="eyebrow">{project.featured ? 'Featured project' : project.categories[0]}</span><span className="project-order">0{project.order}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.technologies.slice(0, large ? 6 : 4).map(tag => <span className="tag" key={tag}>{tag}</span>)}</div><div className="project-actions">{isVerifiedUrl(project.githubUrl) && <a className="btn btn-outline" data-testid={`link-project-github-${project.id}`} href={project.githubUrl} target="_blank" rel="noreferrer" onClick={() => track('project_github_click', { project: project.id })}><Github size={13} /> GitHub</a>}{isVerifiedUrl(project.liveUrl) && <a className="btn btn-outline" data-testid={`link-project-live-${project.id}`} href={project.liveUrl} target="_blank" rel="noreferrer" onClick={() => track('project_demo_click', { project: project.id })}><ExternalLink size={13} /> Live demo</a>}<button className="btn btn-primary" data-testid={`button-case-study-${project.id}`} onClick={() => { onCaseStudy(project); track('project_view', { project: project.id }); }}>View case study <ArrowUpRight size={13} /></button></div></article>;
}

function Projects({ onCaseStudy }: { onCaseStudy: (project: Project) => void }) {
  const [query, setQuery] = useState(''); const [filter, setFilter] = useState('All'); const [sort, setSort] = useState('Featured');
  const featured = projects.filter(project => project.featured).sort((a, b) => a.order - b.order);
  const filtered = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    const result = projects.filter(project => { const matchesFilter = filter === 'All' || (filter === 'Featured' ? project.featured : project.categories.includes(filter) || project.technologies.includes(filter)); const haystack = [project.title, project.description, ...project.technologies, ...project.categories].join(' ').toLowerCase(); return matchesFilter && (!normalized || haystack.includes(normalized)); });
    return [...result].sort((a, b) => sort === 'Alphabetical' ? a.title.localeCompare(b.title) : sort === 'Newest' ? b.year - a.year : sort === 'Technology' ? a.technologies[0].localeCompare(b.technologies[0]) : Number(b.featured) - Number(a.featured) || a.order - b.order);
  }, [filter, query, sort]);
  return <section className="section projects-section" id="projects"><div className="container"><div className="projects-heading"><h2 className="section-title">Projects with a point of view.</h2><p className="section-intro">A curated record of applied machine learning, data analysis, intelligent applications and the systems around them.</p></div><div className="featured-grid">{featured.slice(0, 2).map((project, index) => <ProjectCard key={project.id} project={project} onCaseStudy={onCaseStudy} large={index === 0} />)}</div><div className="filter-bar"><label className="search-field"><Search size={16} /><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search projects..." aria-label="Search projects" data-testid="input-project-search" /></label><label><select className="select-field" value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort projects" data-testid="select-project-sort"><option>Featured</option><option>Newest</option><option>Alphabetical</option><option>Technology</option></select></label></div><div className="filter-pills" role="group" aria-label="Project filters">{projectFilters.map(item => <button className={`filter-pill ${filter === item ? 'is-active' : ''}`} key={item} onClick={() => setFilter(item)} data-testid={`button-project-filter-${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>{item}</button>)}</div><div className="result-count">{filtered.length} of {projects.length} projects shown · all project details are sourced from the brief</div><div className="all-projects-grid">{filtered.map(project => <ProjectCard key={project.id} project={project} onCaseStudy={onCaseStudy} />)}{filtered.length === 0 && <div className="empty-state"><CircleHelp size={25} /><p>No projects match that search or filter.</p><button className="btn btn-quiet btn-sm" onClick={() => { setQuery(''); setFilter('All'); }}>Clear filters</button></div>}</div></div></section>;
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const study = project.caseStudy;
  return <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}><section className="modal modal-wide" role="dialog" tabIndex={-1} aria-modal="true" aria-labelledby="case-title" data-testid="modal-case-study"><button className="icon-btn modal-close" aria-label="Close case study" onClick={onClose}><X size={17} /></button><div className="eyebrow">Case study / {project.categories[0]}</div><h2 id="case-title">{project.title}</h2><p>{project.longDescription}</p><div className="modal-section"><h3>Overview</h3><p>{study.overview}</p></div><div className="modal-section"><h3>Problem</h3><p>{study.problem}</p></div><div className="modal-section"><h3>Objective</h3><p>{study.objective}</p></div><div className="modal-section"><h3>Approach</h3><p>{study.approach}</p></div><div className="modal-section"><h3>Architecture</h3><div className="architecture">{study.architecture.map((step, index) => <div className="architecture-step" key={`${step}-${index}`}>{step}</div>)}</div></div><div className="modal-section"><h3>Implementation</h3><p>{study.implementation}</p></div><div className="modal-section"><h3>Key features</h3><div className="tag-list">{study.keyFeatures.map(feature => <span className="tag" key={feature}>{feature}</span>)}</div></div><div className="modal-section"><h3>Results</h3><p>{study.results}</p></div><div className="modal-actions">{isVerifiedUrl(project.githubUrl) && <a className="btn btn-primary btn-sm" href={project.githubUrl} target="_blank" rel="noreferrer" onClick={() => track('project_github_click', { project: project.id })}><Github size={14} /> GitHub</a>}{isVerifiedUrl(project.liveUrl) && <a className="btn btn-outline btn-sm" href={project.liveUrl} target="_blank" rel="noreferrer" onClick={() => track('project_demo_click', { project: project.id })}><ExternalLink size={14} /> Live demo</a>}</div></section></div>;
}

function GithubShowcase() {
  const repos = projects.filter(project => isVerifiedUrl(project.githubUrl)).slice(0, 6);
  return <section className="section github-section" id="github"><div className="container"><div className="github-top"><div><h2 className="section-title">Featured GitHub projects.</h2></div><a className="btn btn-quiet" href={siteConfig.githubUrl} target="_blank" rel="noreferrer" onClick={() => track('github_click')}><Github size={16} /> View my GitHub <ArrowUpRight size={15} /></a></div><div className="github-grid">{repos.map(repo => <article className="repo-card" key={repo.id}><h3>{repo.title}</h3><p>{repo.description}</p><div className="repo-meta"><i className="repo-language" /> {repo.technologies[0]} <span>·</span> curated repository</div><a className="text-link" href={repo.githubUrl!} target="_blank" rel="noreferrer" onClick={() => track('project_github_click', { project: repo.id })}>Open repository <ArrowUpRight size={14} /></a></article>)}</div><p className="muted" style={{ marginTop: 22, fontSize: '.72rem' }}>Repository stars, forks and update statistics are intentionally not displayed because no GitHub API data is configured.</p></div></section>;
}

function Education() {
  return <section className="section section-tight" id="education"><div className="container"><h2 className="section-title">The foundation behind the work.</h2><div className="education-grid"><article className="education-card"><time>{education[0].years}</time><h3>{education[0].credential}</h3><p>{education[0].school}<br />{education[0].place}</p><div className="internship-badge">{education[0].score}</div></article><div className="education-list">{education.slice(1).map(item => <article className="education-card" key={item.school}><time>{item.years}</time><h3>{item.credential}</h3><p>{item.school} · {item.place}</p><span className="muted" style={{ display: 'block', marginTop: 12, font: '.7rem var(--app-font-mono)' }}>{item.score}</span></article>)}</div></div></div></section>;
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' }); const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle'); const [copied, setCopied] = useState(false);
  const update = (key: keyof typeof form, value: string) => setForm(current => ({ ...current, [key]: value }));
  const copyEmail = async () => { try { await navigator.clipboard.writeText(siteConfig.email); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { setState('error'); } };
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.message.trim()) { setState('error'); return; } setState('loading'); track('contact_submit'); window.setTimeout(() => { window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(form.subject || `Portfolio enquiry from ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)}`; setState('success'); }, 450); };
  return <section className="section contact-section" id="contact"><div className="container contact-grid"><div><h2 className="section-title">Let's connect.</h2><p className="section-intro">For a role, a project conversation or a thoughtful question, the fastest route is email.</p><div className="contact-details"><a className="contact-detail" href={`mailto:${siteConfig.email}`} data-testid="link-contact-email"><Mail size={17} /> {siteConfig.email}</a><a className="contact-detail" href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} data-testid="link-contact-phone"><Phone size={17} /> {siteConfig.phone}</a><span className="contact-detail"><MapPin size={17} /> {siteConfig.location}</span><ExternalProfile kind="linkedin" /><a className="contact-detail" href={siteConfig.githubUrl} target="_blank" rel="noreferrer"><Github size={17} /> github.com/sanketravan</a></div><button className="btn btn-quiet btn-sm" style={{ marginTop: 22 }} onClick={copyEmail} data-testid="button-copy-email">{copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Email copied!' : 'Copy email'}</button></div><form className="contact-form" onSubmit={submit} noValidate data-testid="form-contact"><div className="form-row"><div className="field"><label htmlFor="contact-name">Name</label><input id="contact-name" value={form.name} onChange={e => update('name', e.target.value)} placeholder="Your name" data-testid="input-contact-name" /></div><div className="field"><label htmlFor="contact-email">Email</label><input id="contact-email" type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com" data-testid="input-contact-email" /></div></div><div className="field"><label htmlFor="contact-subject">Subject</label><input id="contact-subject" value={form.subject} onChange={e => update('subject', e.target.value)} placeholder="A role, project or conversation" data-testid="input-contact-subject" /></div><div className="field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" value={form.message} onChange={e => update('message', e.target.value)} placeholder="Tell me a little about what you are working on." data-testid="input-contact-message" /></div>{state === 'error' && <div className="form-error" role="alert">Please add your name, a valid email and a message.</div>}{state === 'loading' && <div className="form-status" role="status">Preparing your email client…</div>}{state === 'success' && <div className="form-status" role="status">Your email client should be open. Thank you.</div>}<button className="btn btn-primary" type="submit" disabled={state === 'loading'} data-testid="button-send-message"><Send size={15} /> {state === 'loading' ? 'Opening mail client' : 'Send message'}</button></form></div></section>;
}

function Footer() {
  return <footer className="footer"><div className="container footer-grid"><div><a className="brand" href="#home"><span className="brand-mark">SR</span><span>Sanket Ravan</span></a><small style={{ display: 'block', marginTop: 12 }}>Data Science Engineer · Python · Machine Learning<br />© 2026 Sanket Ravan. All rights reserved.</small></div><div className="footer-nav">{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}<a href={`mailto:${siteConfig.email}`}>Email</a><a href={siteConfig.resumePath} target="_blank" rel="noreferrer">Resume</a></div></div></footer>;
}

function Home() {
  const [quickOpen, setQuickOpen] = useState(false); const [activeProject, setActiveProject] = useState<Project | null>(null); const [highlighted, setHighlighted] = useState('');
  useEffect(() => { document.title = 'Sanket Ravan | Data Science Engineer | Python & Machine Learning'; const description = 'Portfolio of Sanket Ravan, Data Science Engineer and Python Developer specializing in Machine Learning, Data Analytics, NLP and intelligent applications.'; let meta = document.querySelector('meta[name="description"]'); if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); } meta.setAttribute('content', description); const canonical = document.querySelector('link[rel="canonical"]') || document.createElement('link'); canonical.setAttribute('rel', 'canonical'); canonical.setAttribute('href', siteConfig.canonicalUrl); document.head.appendChild(canonical); }, []);
  useEffect(() => { if (!quickOpen && !activeProject) return; const previous = document.activeElement as HTMLElement; window.setTimeout(() => document.querySelector<HTMLElement>('[role="dialog"]')?.focus(), 0); const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setQuickOpen(false); setActiveProject(null); } }; document.addEventListener('keydown', onKey); return () => { document.removeEventListener('keydown', onKey); previous?.focus?.(); }; }, [quickOpen, activeProject]);
  return <div className="site-shell grain"><Nav openQuickView={() => setQuickOpen(true)} /><main><Hero openQuickView={() => setQuickOpen(true)} /><section className="section-tight band" aria-label="Recruiter summary"><div className="container quick-grid"><div><div className="eyebrow">Recruiter lens</div><h2 className="section-title">A quick read on the signal.</h2><p className="muted" style={{ lineHeight: 1.7, maxWidth: 590 }}>Python-first data science, hands-on internships and a portfolio that moves from analysis to deployable intelligent applications.</p><button className="btn btn-quiet" style={{ marginTop: 22 }} onClick={() => setQuickOpen(true)} data-testid="button-open-quick-view-band"><Zap size={15} /> Open recruiter quick view</button></div><div className="numbers"><div className="number"><strong>2+</strong><span>Internships</span></div><div className="number"><strong>{projects.length}</strong><span>Portfolio projects</span></div><div className="number"><strong>B.Tech</strong><span>CSE — Data Science</span></div></div></div></section><About /><Skills highlighted={highlighted} onHighlight={setHighlighted} /><Experience highlighted={highlighted} onHighlight={setHighlighted} /><Projects onCaseStudy={setActiveProject} /><GithubShowcase /><Education /><Contact /></main><Footer />{quickOpen && <RecruiterQuickView onClose={() => setQuickOpen(false)} />}{activeProject && <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />}</div>;
}

function NotFound() {
  const [, setLocation] = useLocation();
  return <main className="site-shell" style={{ display: 'grid', placeItems: 'center', minHeight: '100dvh' }}><div className="container" style={{ textAlign: 'center' }}><div className="eyebrow">Not found</div><h1 className="section-title" style={{ marginInline: 'auto' }}>This page is outside the model.</h1><p className="section-intro" style={{ marginInline: 'auto' }}>The route you requested is not part of Sanket's portfolio.</p><button className="btn btn-primary" style={{ marginTop: 25 }} onClick={() => setLocation('/')}><ArrowDown size={15} style={{ transform: 'rotate(90deg)' }} /> Back to portfolio</button></div></main>;
}

export default function App() {
  return <Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch>;
}