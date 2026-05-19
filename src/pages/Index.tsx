import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, User, FolderGit2, Briefcase, Settings, ChevronRight,
  Code2, Terminal, ExternalLink, Github, Crosshair, Swords,
  Hexagon, Component, Layers, FileText, FileCheck, Mail, Send,
  Download, Star, Zap, Clock, MapPin, Activity, Shield,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

// ─── Types ────────────────────────────────────────────────────────
type GameTheme = 'riot' | 'valorant' | 'lol' | 'tft';

// ─── Motion presets ───────────────────────────────────────────────
const PAGE = {
  initial:  { opacity: 0, y: 22, filter: 'blur(6px)' },
  animate:  { opacity: 1, y: 0,  filter: 'blur(0px)', transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
  exit:     { opacity: 0, y: -12, filter: 'blur(3px)', transition: { duration: 0.22 } },
};

const STAGGER  = { animate: { transition: { staggerChildren: 0.07 } } };
const FADE_UP  = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};
const FADE_IN  = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
};

// ─── Hooks ────────────────────────────────────────────────────────
function useTyping(text: string, speed = 32, delay = 400) {
  const [out, setOut] = useState('');
  useEffect(() => {
    setOut('');
    const t = setTimeout(() => {
      let i = 0;
      const tick = setInterval(() => {
        setOut(text.slice(0, ++i));
        if (i >= text.length) clearInterval(tick);
      }, speed);
      return () => clearInterval(tick);
    }, delay);
    return () => clearTimeout(t);
  }, [text, speed, delay]);
  return out;
}

// ─── Data ─────────────────────────────────────────────────────────
const PROJECTS = [
  { id: 1, title: 'Project Radiant',  type: 'Full Stack', tech: ['React', 'Node.js', 'WebSockets'], desc: 'Real-time competitive matchmaking with sub-50ms latency and live state sync.', status: 'DEPLOYED' },
  { id: 2, title: 'Hextech Forge',    type: 'Frontend',   tech: ['Vue', 'Three.js', 'WebGL'],       desc: '3D asset viewer and interactive configuration tool for digital assets.',     status: 'BETA'     },
  { id: 3, title: 'Nexus Analytics',  type: 'Data Eng',   tech: ['Python', 'Spark', 'AWS'],          desc: 'High-throughput telemetry pipeline processing 10M+ events per day.',        status: 'LIVE'     },
  { id: 4, title: 'Sentinel API',     type: 'Backend',    tech: ['Go', 'gRPC', 'PostgreSQL'],        desc: 'Distributed microservice for fine-grained authorization at scale.',         status: 'LIVE'     },
];

const EXPERIENCE = [
  { id: 1, role: 'Senior Software Engineer', company: 'Tech Giants Inc.', time: '2022 – Present', kda: '14/2/8',  outcome: 'VICTORY', gold: '15.2k' },
  { id: 2, role: 'Software Engineer II',     company: 'Startup.io',       time: '2019 – 2022',    kda: '10/4/12', outcome: 'VICTORY', gold: '12.4k' },
  { id: 3, role: 'Junior Web Developer',     company: 'Agency LLC',        time: '2018 – 2019',    kda: '5/5/5',   outcome: 'DEFEAT',  gold: '8.1k'  },
];

const SYNERGIES = [
  { trait: 'Frontend', level: 'Prismatic', desc: 'Pixel-perfect interfaces at warp speed.', champions: ['React', 'TypeScript', 'Tailwind', 'Framer Motion'] },
  { trait: 'Backend',  level: 'Gold',      desc: 'Architects of the unseen data layer.',    champions: ['Node.js', 'Python', 'Go', 'PostgreSQL']            },
  { trait: 'DevOps',   level: 'Silver',    desc: 'Keeper of the deployment gates.',         champions: ['Docker', 'AWS', 'CI/CD', 'Linux']                  },
];

const TECH = ['React', 'TypeScript', 'Node.js', 'Python', 'Go', 'PostgreSQL', 'AWS', 'Docker', 'GraphQL', 'Redis'];

// ─── Root ─────────────────────────────────────────────────────────
export default function Index() {
  const [tab,   setTab]   = useState('overview');
  const [theme, setTheme] = useState<GameTheme>('riot');

  const go = (t: string, g: GameTheme) => { setTab(t); setTheme(g); };

  return (
    <div
      data-theme={theme}
      className="flex h-screen w-full overflow-hidden"
      style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))', transition: 'background-color 0.5s, color 0.5s' }}
    >
      <Sidebar tab={tab} go={go} />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar tab={tab} />

        {/* Scrollable content with dot-grid + gradient blobs */}
        <div
          className="flex-1 overflow-y-auto relative dot-grid"
          style={{
            background: `
              radial-gradient(ellipse 65% 55% at 85% -5%,  var(--glow-primary,rgba(255,61,80,0.10)), transparent 70%),
              radial-gradient(ellipse 55% 45% at -5% 95%,  var(--glow-accent, rgba(200,155,60,0.08)), transparent 60%),
              hsl(var(--background))
            `,
            transition: 'background 0.5s',
          }}
        >
          {/* Scanline overlay */}
          <div className="pointer-events-none absolute inset-0 z-10"
            style={{ background: 'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.05) 2px,rgba(0,0,0,0.05) 4px)' }}
          />

          <div className="relative z-20 px-10 py-10 max-w-[1080px] mx-auto">
            <AnimatePresence mode="wait">
              {tab === 'overview'  && <motion.div key="overview"  {...PAGE}><OverviewTab /></motion.div>}
              {tab === 'about'     && <motion.div key="about"     {...PAGE}><AboutTab /></motion.div>}
              {tab === 'projects'  && <motion.div key="projects"  {...PAGE}><ProjectsTab /></motion.div>}
              {tab === 'resume'    && <motion.div key="resume"    {...PAGE}><ResumeTab /></motion.div>}
              {tab === 'contact'   && <motion.div key="contact"   {...PAGE}><ContactTab /></motion.div>}
              {tab === 'valorant'  && <motion.div key="valorant"  {...PAGE}><ValorantTab /></motion.div>}
              {tab === 'lol'       && <motion.div key="lol"       {...PAGE}><LoLTab /></motion.div>}
              {tab === 'tft'       && <motion.div key="tft"       {...PAGE}><TFTTab /></motion.div>}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────
function Sidebar({ tab, go }: { tab: string; go: (t: string, g: GameTheme) => void }) {
  return (
    <aside
      className="w-[210px] flex-shrink-0 flex flex-col z-30"
      style={{ background: 'rgba(5,7,13,0.96)', borderRight: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(24px)' }}
    >
      {/* Logo */}
      <div className="h-[56px] flex items-center px-5 flex-shrink-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 bg-primary clip-corner-tl flex items-center justify-center flex-shrink-0">
            <Code2 className="w-3 h-3 text-primary-foreground" />
          </div>
          <div>
            <p className="font-display text-[10px] tracking-[0.3em] text-white/90 uppercase leading-none">Portfolio</p>
            <p className="text-[7px] text-white/25 tracking-[0.2em] uppercase mt-0.5">v14.2.1</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-3.5 pt-3 pb-1 flex-shrink-0">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full h-9 bg-primary text-primary-foreground font-display text-[9px] tracking-[0.25em] uppercase clip-corner cursor-pointer flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          style={{ boxShadow: '0 0 0 rgba(255,61,80,0)' }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 22px var(--glow-primary, rgba(255,61,80,0.4))')}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 0 0 rgba(255,61,80,0)')}
        >
          <Play className="w-3 h-3 fill-current" /> Hire Me
        </motion.button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-2 flex flex-col" aria-label="Main navigation">
        <NavSection label="Base Client">
          <NavItem icon={<User      size={12} />} label="Overview"            active={tab === 'overview'} onClick={() => go('overview','riot')} />
          <NavItem icon={<FileText  size={12} />} label="About Me"            active={tab === 'about'}    onClick={() => go('about',   'riot')} />
          <NavItem icon={<FolderGit2 size={12}/>} label="Projects"            active={tab === 'projects'} onClick={() => go('projects','riot')} />
          <NavItem icon={<FileCheck size={12} />} label="Resume & Cover"      active={tab === 'resume'}   onClick={() => go('resume',  'riot')} />
          <NavItem icon={<Mail      size={12} />} label="Contact"             active={tab === 'contact'}  onClick={() => go('contact', 'riot')} />
        </NavSection>

        <NavSection label="Thematic">
          <NavItem icon={<Crosshair size={12} />} label="Valorant — Arsenal"  active={tab === 'valorant'} onClick={() => go('valorant','valorant')} accent="#00D4A8" />
          <NavItem icon={<Swords    size={12} />} label="League — History"    active={tab === 'lol'}      onClick={() => go('lol',    'lol')}      accent="#C8983A" />
          <NavItem icon={<Hexagon   size={12} />} label="TFT — Synergies"     active={tab === 'tft'}      onClick={() => go('tft',    'tft')}      accent="#A870D8" />
        </NavSection>
      </nav>

      {/* Profile */}
      <div className="p-3 flex-shrink-0" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center gap-2.5 cursor-pointer group p-2 rounded-sm hover:bg-white/[0.04] transition-colors duration-150">
          <div className="relative flex-shrink-0">
            <div className="w-7 h-7 clip-corner-tl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Terminal size={12} className="text-white/50 group-hover:text-primary transition-colors duration-200" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 status-pulse border border-black/80" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-semibold text-white/80 truncate tracking-wide leading-none">Dev_Main<span className="text-white/30">#NA1</span></p>
            <p className="text-[8px] text-emerald-400 uppercase tracking-[0.15em] mt-0.5">● Online</p>
          </div>
          <Settings size={11} className="text-white/25 group-hover:text-white/60 transition-colors cursor-pointer flex-shrink-0" />
        </div>
      </div>
    </aside>
  );
}

function NavSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-1">
      <div className="px-4 pt-4 pb-1">
        <p className="text-[7px] font-bold text-white/22 uppercase tracking-[0.28em]">{label}</p>
      </div>
      {children}
    </div>
  );
}

function NavItem({ icon, label, active, onClick, accent }: {
  icon: React.ReactNode; label: string; active: boolean; onClick: () => void; accent?: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className="w-full flex items-center gap-2.5 px-4 py-2 text-[9.5px] tracking-[0.14em] uppercase font-semibold transition-all duration-150 cursor-pointer relative group focus-visible:outline-none"
    >
      {/* Active bar */}
      {active && (
        <motion.span
          layoutId="nav-indicator"
          className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary"
          style={{ boxShadow: '0 0 8px hsl(var(--primary)/0.8)' }}
          transition={{ type: 'spring', stiffness: 380, damping: 38 }}
        />
      )}
      <span className={`flex-shrink-0 transition-colors duration-150 ${active ? 'text-primary' : 'text-white/28 group-hover:text-white/60'}`}
        style={!active && accent ? { color: accent + '80' } : undefined}>
        {icon}
      </span>
      <span className={`truncate transition-colors duration-150 ${active ? 'text-white' : 'text-white/38 group-hover:text-white/70'}`}>
        {label}
      </span>
      {active && <ChevronRight size={8} className="text-primary/50 flex-shrink-0 ml-auto" />}
    </button>
  );
}

// ─── Top Bar ──────────────────────────────────────────────────────
function TopBar({ tab }: { tab: string }) {
  return (
    <header
      className="h-[40px] flex items-center justify-between px-6 flex-shrink-0 z-10"
      style={{ background: 'rgba(5,7,13,0.7)', borderBottom: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(12px)' }}
    >
      <div className="flex items-center gap-1.5 text-[9px] font-medium text-white/25 uppercase tracking-[0.18em]">
        <span>Portfolio</span>
        <ChevronRight size={8} className="text-white/15" />
        <span className="text-white/55 capitalize">{tab}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[9px] font-mono text-white/18 hidden sm:block">patch 14.2.1</span>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-white/10 hover:bg-white/40 cursor-pointer transition-colors" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/10 hover:bg-white/40 cursor-pointer transition-colors" />
          <div className="w-2.5 h-2.5 rounded-full bg-primary/50 hover:bg-primary cursor-pointer transition-colors" />
        </div>
      </div>
    </header>
  );
}

// ─── Shared: Section header ───────────────────────────────────────
function SectionHeader({ eyebrow, title, accent }: { eyebrow: string; title: string; accent?: string }) {
  const c = accent ?? 'hsl(var(--primary))';
  return (
    <motion.div variants={FADE_UP} className="mb-10">
      <p className="text-[9px] font-bold tracking-[0.32em] uppercase mb-2" style={{ color: c }}>{eyebrow}</p>
      <h2 className="font-display text-[2.8rem] font-normal uppercase tracking-wide text-white leading-none">{title}</h2>
      <div className="mt-3 h-[1.5px] w-14 rounded-full" style={{ backgroundColor: c }} />
    </motion.div>
  );
}

// ─── Shared: Glass panel ──────────────────────────────────────────
function Panel({ children, className = '', hover = false, style }: {
  children: React.ReactNode; className?: string; hover?: boolean; style?: React.CSSProperties;
}) {
  return (
    <motion.div
      variants={FADE_UP}
      whileHover={hover ? { y: -2, transition: { duration: 0.2 } } : undefined}
      className={`glass rounded-sm ${hover ? 'hover:border-white/[0.14] transition-all duration-200 cursor-default' : ''} ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

// ─── Shared: Filter pills ─────────────────────────────────────────
function Pill({ label, active, onClick, accent }: { label: string; active: boolean; onClick: () => void; accent?: string }) {
  const c = accent ?? 'hsl(var(--primary))';
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className="text-[8.5px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 border transition-all duration-150 cursor-pointer focus-visible:outline-none"
      style={active
        ? { borderColor: c, color: c, backgroundColor: `${c}18` }
        : { borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.38)' }
      }
    >
      {label}
    </button>
  );
}

// ═══════════════════════════════════════════════════════════════════
// OVERVIEW
// ═══════════════════════════════════════════════════════════════════
function OverviewTab() {
  const subtitle = useTyping('Full Stack Engineer  //  Challenger Tier  //  Available');

  return (
    <motion.div variants={STAGGER} initial="initial" animate="animate">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <Panel className="hud-corners p-10 mb-5" style={{ minHeight: '42vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {/* Status line */}
        <motion.div variants={FADE_IN} className="flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-pulse" />
          <span className="text-[9px] font-mono text-emerald-400 tracking-[0.22em] uppercase">// System Online — Ready for Deployment</span>
        </motion.div>

        {/* Name */}
        <motion.div variants={FADE_UP} className="flex-1 flex flex-col justify-center">
          <h1
            className="font-display uppercase leading-none mb-4 text-white"
            style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)', letterSpacing: '-0.01em', textShadow: '0 0 60px rgba(255,255,255,0.08)' }}
          >
            Super<span style={{ color: 'hsl(var(--primary))', textShadow: '0 0 30px hsl(var(--primary)/0.5)' }}>Dev</span>
          </h1>

          <div className="flex items-center gap-2 text-white/50 text-[11px] font-medium tracking-[0.2em] uppercase min-h-[20px]">
            <span>{subtitle}</span>
            <span className="cursor-blink text-primary" style={{ lineHeight: 1 }}>█</span>
          </div>
        </motion.div>

        {/* Bottom divider with tags */}
        <motion.div variants={FADE_IN} className="mt-8 pt-5 flex items-center gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          {['React', 'Node.js', 'Go', 'PostgreSQL', 'AWS'].map(t => (
            <span key={t} className="text-[8px] font-mono text-white/28 uppercase tracking-widest">{t}</span>
          ))}
          <div className="flex-1" />
          <Activity size={12} className="text-primary/50" />
          <span className="text-[8px] font-mono text-primary/50 tracking-widest">99 LP</span>
        </motion.div>
      </Panel>

      {/* ── Stats row ─────────────────────────────────────────── */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {[
          { label: 'Years Active',      value: '6+',   sub: 'Since 2018',    icon: <Clock   size={13} /> },
          { label: 'Projects Shipped',  value: '24',   sub: 'In Production', icon: <Zap     size={13} /> },
          { label: 'Tech Mastered',     value: '18+',  sub: '& Counting',    icon: <Star    size={13} /> },
          { label: 'Current Rank',      value: 'S99',  sub: 'Challenger',    icon: <Shield  size={13} /> },
        ].map(s => (
          <Panel key={s.label} hover className="p-5">
            <div className="flex items-center gap-1.5 text-white/32 text-[8px] uppercase tracking-[0.2em] mb-3">
              <span className="text-primary/60">{s.icon}</span>
              {s.label}
            </div>
            <div className="font-display text-[2.2rem] text-white leading-none mb-1">{s.value}</div>
            <div className="text-[8px] text-white/30 uppercase tracking-wider">{s.sub}</div>
          </Panel>
        ))}
      </div>

      {/* ── Bio + Arsenal ────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3">
        <Panel hover className="col-span-2 p-7">
          <p className="text-[8.5px] text-white/32 uppercase tracking-[0.25em] font-bold mb-3">Player Bio</p>
          <p className="text-white/65 text-[13px] leading-[1.75] mb-5">
            A highly adaptable engineer specializing in full-stack web development. Known for high APM in React, Node.js, and scaling distributed systems. Always playing for the objective and optimizing team workflows for victory.
          </p>
          <div className="h-px bg-white/[0.06] mb-4" />
          <p className="text-[8.5px] text-white/32 uppercase tracking-[0.25em] font-bold mb-3">Core Arsenal</p>
          <div className="flex flex-wrap gap-1.5">
            {TECH.map(t => (
              <span key={t} className="text-[8.5px] font-mono text-white/42 px-2.5 py-1 tracking-wider uppercase hover:text-white/70 hover:border-white/25 transition-colors duration-150 cursor-default"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                {t}
              </span>
            ))}
          </div>
        </Panel>

        <div className="flex flex-col gap-3">
          <Panel hover className="flex-1 p-5">
            <p className="text-[8.5px] text-white/32 uppercase tracking-[0.25em] font-bold mb-4">Current Rank</p>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full p-[2px] flex-shrink-0 bg-gradient-to-br from-cyan-400 to-blue-600">
                <div className="w-full h-full rounded-full flex items-center justify-center" style={{ background: 'hsl(var(--card))' }}>
                  <span className="font-display text-base text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-blue-600">S</span>
                </div>
              </div>
              <div>
                <p className="font-display text-xl text-white uppercase leading-none">Senior</p>
                <p className="text-[10px] text-cyan-400 tracking-widest mt-0.5">99 LP</p>
              </div>
            </div>
          </Panel>
          <Panel hover className="flex-1 p-5">
            <p className="text-[8.5px] text-white/32 uppercase tracking-[0.25em] font-bold mb-3">Role</p>
            <p className="text-[8.5px] font-bold text-primary uppercase tracking-[0.2em] mb-1">Primary</p>
            <p className="text-white/65 text-[12px] mb-3">Full Stack / Architecture</p>
            <p className="text-[8.5px] font-bold text-accent uppercase tracking-[0.2em] mb-1">Secondary</p>
            <p className="text-white/65 text-[12px]">UI/UX & Design Systems</p>
          </Panel>
        </div>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// ABOUT
// ═══════════════════════════════════════════════════════════════════
function AboutTab() {
  return (
    <motion.div variants={STAGGER} initial="initial" animate="animate">
      <SectionHeader eyebrow="Champion Lore" title="About Me" />

      <div className="grid grid-cols-3 gap-5">
        {/* Portrait */}
        <Panel className="row-span-2 overflow-hidden p-0 relative" style={{ minHeight: '420px' }}>
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30 hover:opacity-45 transition-opacity duration-700"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop')" }}
            role="img" aria-label="Tech workspace"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <div className="absolute bottom-6 left-6 z-10">
            <div className="flex items-center gap-1.5 text-[8px] text-white/40 uppercase tracking-widest mb-1.5">
              <MapPin size={9} className="text-primary" /> Origin
            </div>
            <h3 className="font-display text-2xl text-white uppercase leading-none mb-1">Seattle</h3>
            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">WA, USA</p>
          </div>
        </Panel>

        {/* Story */}
        <Panel hover className="col-span-2 p-7">
          <h3 className="font-display text-[0.9rem] text-white uppercase tracking-wider mb-5 pb-4"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            Background Story
          </h3>
          <div className="space-y-4 text-white/58 text-[13px] leading-[1.8]">
            <p>Forged in the fires of early-stage startups, I adapted to rapid iteration and high-pressure deployments. My journey began with simple frontend scripts and evolved into architecting robust, scalable backend systems capable of handling millions of requests.</p>
            <p>I believe code is like a well-coordinated team fight: every component must play its part, communicate effectively, and execute with precision. When I'm not optimizing queries or refining UI components, I'm exploring new frameworks to add to my arsenal.</p>
          </div>
        </Panel>

        {/* Attribute cards */}
        <div className="col-span-2 grid grid-cols-3 gap-3">
          {[
            { label: 'Primary Role',  value: 'Full Stack / Architecture', accent: 'primary' },
            { label: 'Secondary',     value: 'UI/UX & Design Systems',    accent: 'accent'  },
            { label: 'Education',     value: 'B.S. Computer Science',     accent: 'primary' },
            { label: 'Availability',  value: 'Open to Offers',            accent: 'accent'  },
            { label: 'Timezone',      value: 'PST (UTC-8)',                accent: 'primary' },
            { label: 'Location',      value: 'Seattle, WA',               accent: 'accent'  },
          ].map(a => (
            <Panel key={a.label} hover className="p-4">
              <p className="text-[8px] text-white/28 uppercase tracking-widest mb-2">{a.label}</p>
              <p className="text-white/80 text-[12px] font-medium">{a.value}</p>
              <div className="mt-2 h-[1px] w-6 rounded-full"
                style={{ backgroundColor: `hsl(var(--${a.accent})/0.5)` }} />
            </Panel>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// PROJECTS
// ═══════════════════════════════════════════════════════════════════
function ProjectsTab() {
  const filters = ['All', 'Full Stack', 'Frontend', 'Backend', 'Data Eng'];
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.type === filter);

  return (
    <motion.div variants={STAGGER} initial="initial" animate="animate">
      <div className="flex items-end justify-between mb-10">
        <SectionHeader eyebrow="Collection" title="Featured Projects" />
        <motion.div variants={FADE_IN} className="flex flex-wrap gap-1.5 pb-[3.9rem]">
          {filters.map(f => <Pill key={f} label={f} active={filter === f} onClick={() => setFilter(f)} />)}
        </motion.div>
      </div>

      <motion.div variants={STAGGER} className="grid grid-cols-2 gap-4">
        {visible.map(p => (
          <motion.div key={p.id} variants={FADE_UP}>
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project }: { project: typeof PROJECTS[0] }) {
  const live = project.status === 'DEPLOYED' || project.status === 'LIVE';
  return (
    <motion.div
      whileHover={{ y: -3, transition: { duration: 0.22 } }}
      className="glass rounded-sm overflow-hidden group cursor-default"
      style={{ border: '1px solid rgba(255,255,255,0.07)' }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = 'hsl(var(--primary)/0.35)')}
      onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)')}
    >
      {/* Thumbnail */}
      <div className="h-44 relative overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-12 group-hover:opacity-25 group-hover:scale-105 transition-all duration-700"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop')" }}
          role="img" aria-label={project.title}
        />
        {/* Status */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
          <span className={`text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 ${live ? 'text-emerald-400' : 'text-amber-400'}`}
            style={{ background: live ? 'rgba(52,211,153,0.12)' : 'rgba(251,191,36,0.12)', border: `1px solid ${live ? 'rgba(52,211,153,0.3)' : 'rgba(251,191,36,0.3)'}` }}>
            ● {project.status}
          </span>
        </div>
        {/* Type badge + title */}
        <div className="absolute bottom-4 left-4 z-20">
          <span className="text-[8px] font-bold uppercase tracking-widest text-primary px-2 py-0.5 mb-2 inline-block"
            style={{ background: 'hsl(var(--primary)/0.18)', border: '1px solid hsl(var(--primary)/0.35)' }}>
            {project.type}
          </span>
          <h3 className="font-display text-[1.1rem] text-white uppercase tracking-wide leading-none">{project.title}</h3>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <p className="text-white/52 text-[12.5px] leading-[1.7] mb-4 line-clamp-2">{project.desc}</p>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map(t => (
            <span key={t} className="text-[8.5px] font-mono text-white/40 px-2 py-0.5 uppercase tracking-wider"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <button className="flex-1 h-8 text-[8.5px] font-bold uppercase tracking-widest text-white/50 flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-150 hover:text-white hover:border-white/30 focus-visible:outline-none"
            style={{ border: '1px solid rgba(255,255,255,0.12)' }}>
            <Github size={11} /> Source
          </button>
          <button className="flex-1 h-8 text-[8.5px] font-bold uppercase tracking-widest text-primary-foreground flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-150 hover:opacity-90 focus-visible:outline-none"
            style={{ background: 'hsl(var(--primary))', boxShadow: '0 0 0 rgba(255,61,80,0)' }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 16px hsl(var(--primary)/0.4)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 0 0 rgba(255,61,80,0)')}>
            <ExternalLink size={11} /> Live
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// RESUME
// ═══════════════════════════════════════════════════════════════════
function ResumeTab() {
  return (
    <motion.div variants={STAGGER} initial="initial" animate="animate">
      <div className="flex items-end justify-between mb-10">
        <SectionHeader eyebrow="Career Documentation" title="Resume & Cover Letter" />
        <motion.div variants={FADE_IN} className="pb-[3.9rem]">
          <button
            className="h-9 px-5 text-[9px] font-bold uppercase tracking-widest text-primary-foreground flex items-center gap-2 cursor-pointer clip-corner hover:opacity-90 transition-opacity focus-visible:outline-none"
            style={{ background: 'hsl(var(--primary))' }}
          >
            <Download size={12} /> Download PDF
          </button>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Cover Letter */}
        <Panel hover className="p-7">
          <div className="flex items-center gap-2.5 mb-6 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <FileText size={14} className="text-primary flex-shrink-0" />
            <h3 className="font-display text-[0.85rem] text-white uppercase tracking-wider">Cover Letter</h3>
          </div>
          <div className="space-y-3 text-white/52 text-[12px] leading-[1.8] font-mono">
            <p>Dear Hiring Manager,</p>
            <p>I am writing to express my interest in joining your team. Having spent years honing my skills across the stack, I have developed a deep appreciation for systems that are not only highly functional but also deliver an exceptional user experience.</p>
            <p>My background involves building scalable microservices, optimizing complex database queries, and crafting pixel-perfect frontends. I thrive in environments that challenge me to adapt quickly.</p>
            <p>I look forward to discussing how my technical skills and strategic mindset can contribute to your next major release.</p>
            <div className="pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <p>GL HF,</p>
              <p className="font-display text-[1rem] text-white tracking-wider mt-0.5">SuperDev</p>
            </div>
          </div>
        </Panel>

        {/* Resume Highlights */}
        <Panel hover className="p-7">
          <div className="flex items-center gap-2.5 mb-6 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <FileCheck size={14} className="text-primary flex-shrink-0" />
            <h3 className="font-display text-[0.85rem] text-white uppercase tracking-wider">Resume Highlights</h3>
          </div>
          <div className="space-y-5">
            <div>
              <p className="text-[8.5px] font-bold text-primary uppercase tracking-widest mb-2.5">Core Competencies</p>
              <div className="flex flex-wrap gap-1.5">
                {['React', 'TypeScript', 'Node.js', 'Python', 'System Design', 'AWS', 'Docker'].map(s => (
                  <span key={s} className="text-[8px] font-mono text-white/42 px-2 py-0.5 uppercase tracking-wider rounded-sm"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)' }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[8.5px] font-bold text-primary uppercase tracking-widest mb-3">Experience</p>
              <div className="space-y-3">
                {EXPERIENCE.map(e => (
                  <div key={e.role} className="pl-3 hover:pl-4 transition-all duration-150"
                    style={{ borderLeft: '2px solid rgba(255,255,255,0.12)' }}>
                    <p className="text-white/80 text-[12px] font-semibold">{e.role}</p>
                    <p className="text-white/38 text-[11px] mt-0.5">{e.company} · {e.time}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[8.5px] font-bold text-primary uppercase tracking-widest mb-3">Education</p>
              <div className="pl-3" style={{ borderLeft: '2px solid rgba(255,255,255,0.12)' }}>
                <p className="text-white/80 text-[12px] font-semibold">B.S. Computer Science</p>
                <p className="text-white/38 text-[11px] mt-0.5">University of Technology · 2015 – 2019</p>
              </div>
            </div>
          </div>
        </Panel>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// CONTACT
// ═══════════════════════════════════════════════════════════════════
function ContactTab() {
  return (
    <motion.div variants={STAGGER} initial="initial" animate="animate" className="max-w-lg mx-auto">
      <motion.div variants={FADE_UP} className="text-center mb-8">
        <p className="text-[9px] font-bold text-primary tracking-[0.32em] uppercase mb-2">Support Ticket</p>
        <h2 className="font-display text-[2.8rem] text-white uppercase tracking-wide leading-none">Contact Me</h2>
        <div className="mt-3 h-[1.5px] w-10 rounded-full bg-primary mx-auto" />
      </motion.div>

      <Panel className="p-7 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, hsl(var(--primary)/0.6), transparent)' }} />
        <form className="space-y-4" onSubmit={e => e.preventDefault()} noValidate>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="c-name" className="text-[8.5px] font-bold text-white/35 uppercase tracking-widest block">Summoner Name</label>
              <Input id="c-name" className="bg-white/[0.04] border-white/[0.1] rounded-none focus-visible:ring-1 focus-visible:ring-primary text-white text-[12px] h-9 placeholder:text-white/20" placeholder="Your name" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="c-email" className="text-[8.5px] font-bold text-white/35 uppercase tracking-widest block">Comms Channel</label>
              <Input id="c-email" type="email" className="bg-white/[0.04] border-white/[0.1] rounded-none focus-visible:ring-1 focus-visible:ring-primary text-white text-[12px] h-9 placeholder:text-white/20" placeholder="your@email.com" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="c-subject" className="text-[8.5px] font-bold text-white/35 uppercase tracking-widest block">Subject</label>
            <Input id="c-subject" className="bg-white/[0.04] border-white/[0.1] rounded-none focus-visible:ring-1 focus-visible:ring-primary text-white text-[12px] h-9 placeholder:text-white/20" placeholder="Job Opportunity / Collab / Networking" />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="c-msg" className="text-[8.5px] font-bold text-white/35 uppercase tracking-widest block">Message</label>
            <Textarea id="c-msg" className="bg-white/[0.04] border-white/[0.1] rounded-none focus-visible:ring-1 focus-visible:ring-primary min-h-[120px] text-white text-[12px] resize-none placeholder:text-white/20" placeholder="Type your message…" />
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            className="w-full h-10 text-[9px] font-bold uppercase tracking-widest text-primary-foreground flex items-center justify-center gap-2 cursor-pointer clip-corner focus-visible:outline-none"
            style={{ background: 'hsl(var(--primary))' }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 24px hsl(var(--primary)/0.45)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
          >
            <Send size={12} /> Submit Ticket
          </motion.button>
        </form>
      </Panel>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// VALORANT
// ═══════════════════════════════════════════════════════════════════
const V_ACCENT = '#00D4A8';
function ValorantTab() {
  const [filter, setFilter] = useState('All Roles');
  const roles = ['All Roles', 'Duelist (Frontend)', 'Controller (Backend)', 'Sentinel (Infra)'];
  return (
    <motion.div variants={STAGGER} initial="initial" animate="animate">
      <div className="flex items-end justify-between mb-10">
        <SectionHeader eyebrow="Select Agent" title="Project Arsenal" accent={V_ACCENT} />
        <motion.div variants={FADE_IN} className="flex flex-wrap gap-1.5 pb-[3.9rem]">
          {roles.map(r => <Pill key={r} label={r} active={filter === r} onClick={() => setFilter(r)} accent={V_ACCENT} />)}
        </motion.div>
      </div>
      <motion.div variants={STAGGER} className="grid grid-cols-2 gap-4">
        {PROJECTS.map(p => (
          <motion.div key={p.id} variants={FADE_UP}>
            <motion.div
              whileHover={{ y: -3, transition: { duration: 0.22 } }}
              className="glass rounded-sm overflow-hidden group cursor-default"
              style={{ border: '1px solid rgba(255,255,255,0.07)' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = `${V_ACCENT}50`)}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)')}
            >
              {/* Thumbnail */}
              <div className="h-40 relative overflow-hidden flex items-end" style={{ background: 'rgba(255,255,255,0.02)' }}>
                {/* Angular accent shapes */}
                <div className="absolute top-0 right-0 pointer-events-none" style={{ width: 0, height: 0, borderLeft: '80px solid transparent', borderTop: '140px solid rgba(255,70,85,0.06)', transition: 'border-top-color 0.4s' }} />
                <div className="absolute bottom-0 left-0 pointer-events-none" style={{ width: 0, height: 0, borderRight: '60px solid transparent', borderBottom: `110px solid ${V_ACCENT}0A` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent z-10" />
                {/* Left accent bar */}
                <div className="absolute top-0 left-0 w-[2px] h-full z-20" style={{ backgroundColor: 'hsl(var(--primary))' }} />
                <div className="absolute bottom-4 left-5 z-20">
                  <span className="text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 mb-1.5 inline-block"
                    style={{ color: 'hsl(var(--primary))', background: 'hsl(var(--primary)/0.18)', border: '1px solid hsl(var(--primary)/0.4)' }}>
                    {p.type}
                  </span>
                  <h3 className="font-display text-[1.1rem] text-white uppercase tracking-wide leading-none">{p.title}</h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-white/50 text-[12.5px] leading-[1.7] mb-4 line-clamp-2">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tech.map(t => (
                    <span key={t} className="text-[8.5px] font-bold uppercase tracking-wider px-2 py-0.5"
                      style={{ color: V_ACCENT, background: `${V_ACCENT}10`, border: `1px solid ${V_ACCENT}35` }}>{t}</span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 h-8 text-[8.5px] font-bold uppercase tracking-widest text-white/45 flex items-center justify-center gap-1.5 cursor-pointer hover:text-white/80 transition-colors focus-visible:outline-none"
                    style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                    <Github size={11} /> Source
                  </button>
                  <button className="flex-1 h-8 text-[8.5px] font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-none hover:opacity-90 transition-opacity"
                    style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
                    <ExternalLink size={11} /> Deploy
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// LOL
// ═══════════════════════════════════════════════════════════════════
const LOL_GOLD = '#C8983A';
function LoLTab() {
  return (
    <motion.div variants={STAGGER} initial="initial" animate="animate">
      <div className="text-center mb-10">
        <SectionHeader eyebrow="Ranked Solo / Duo" title="Match History" accent={LOL_GOLD} />
      </div>
      <motion.div variants={STAGGER} className="flex flex-col gap-3 max-w-3xl mx-auto">
        {EXPERIENCE.map(exp => {
          const win = exp.outcome === 'VICTORY';
          return (
            <motion.div
              key={exp.id}
              variants={FADE_UP}
              whileHover={{ x: 3, transition: { duration: 0.18 } }}
              className="glass flex items-center overflow-hidden relative cursor-default group"
              style={{ borderLeft: `3px solid ${win ? LOL_GOLD : 'hsl(var(--destructive))'}`, border: `1px solid rgba(255,255,255,0.07)`, borderLeftWidth: 3, borderLeftColor: win ? LOL_GOLD : 'hsl(var(--destructive))' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = win ? `${LOL_GOLD}50` : 'rgba(220,50,50,0.4)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)')}
            >
              {/* Hextech corner marks */}
              <div className="absolute top-1.5 left-1.5 w-2 h-2 pointer-events-none" style={{ borderTop: `1px solid ${LOL_GOLD}45`, borderLeft: `1px solid ${LOL_GOLD}45` }} />
              <div className="absolute bottom-1.5 right-1.5 w-2 h-2 pointer-events-none" style={{ borderBottom: `1px solid ${LOL_GOLD}45`, borderRight: `1px solid ${LOL_GOLD}45` }} />

              {/* Outcome */}
              <div className="w-24 flex-shrink-0 px-4 py-5">
                <span className="font-display text-[9.5px] tracking-widest block" style={{ color: win ? LOL_GOLD : 'hsl(var(--destructive))' }}>{exp.outcome}</span>
                <span className="text-[8px] text-white/30 mt-0.5 block">{exp.time}</span>
              </div>

              {/* Role */}
              <div className="flex-1 flex items-center gap-3.5 px-5 py-5" style={{ borderLeft: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="w-9 h-9 flex items-center justify-center relative flex-shrink-0"
                  style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${LOL_GOLD}45` }}>
                  <div className="absolute inset-[3px]" style={{ border: '1px solid rgba(255,255,255,0.06)' }} />
                  <Briefcase size={13} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-[0.85rem] text-white uppercase tracking-wide leading-none mb-0.5">{exp.role}</h3>
                  <p className="text-[10px] font-medium" style={{ color: LOL_GOLD }}>{exp.company}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="flex-shrink-0 flex items-center gap-6 px-5 py-5" style={{ borderLeft: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="text-center">
                  <p className="text-[7px] text-white/28 uppercase tracking-widest mb-1">Impact</p>
                  <p className="font-mono font-bold text-white text-[12px] tracking-widest">{exp.kda}</p>
                </div>
                <div className="text-center">
                  <p className="text-[7px] text-white/28 uppercase tracking-widest mb-1">Gold</p>
                  <p className="font-mono font-bold text-[12px] tracking-widest" style={{ color: LOL_GOLD }}>{exp.gold}</p>
                </div>
              </div>

              <div className="w-8 flex justify-center flex-shrink-0">
                <ChevronRight size={13} className="text-white/20 group-hover:text-white/60 transition-colors duration-150" />
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// TFT
// ═══════════════════════════════════════════════════════════════════
type SynergyLevel = 'Prismatic' | 'Gold' | 'Silver';
const TFT_STYLES: Record<SynergyLevel, { text: string; border: string; bg: string; dot: string; barCls: string }> = {
  Prismatic: { text: '#c084fc', border: 'rgba(192,132,252,0.4)', bg: 'rgba(192,132,252,0.07)', dot: '#c084fc', barCls: 'bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400' },
  Gold:      { text: '#fbbf24', border: 'rgba(251,191,36,0.4)',  bg: 'rgba(251,191,36,0.07)',  dot: '#fbbf24', barCls: 'bg-amber-400'  },
  Silver:    { text: '#94a3b8', border: 'rgba(148,163,184,0.35)',bg: 'rgba(148,163,184,0.06)', dot: '#94a3b8', barCls: 'bg-slate-400'  },
};
const TFT_ACCENT = '#A870D8';

function TFTTab() {
  return (
    <motion.div variants={STAGGER} initial="initial" animate="animate">
      <div className="flex items-end justify-between mb-10">
        <SectionHeader eyebrow="Active Traits" title="Synergies" accent={TFT_ACCENT} />
        <motion.div variants={FADE_IN} className="flex items-center gap-2 px-4 py-2 mb-[3.9rem]"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <Layers size={13} className="text-primary" />
          <span className="font-display text-[0.8rem] text-white">Level 9</span>
        </motion.div>
      </div>

      <motion.div variants={STAGGER} className="grid grid-cols-3 gap-4">
        {SYNERGIES.map(syn => {
          const s = TFT_STYLES[syn.level as SynergyLevel] ?? TFT_STYLES.Silver;
          return (
            <motion.div
              key={syn.trait}
              variants={FADE_UP}
              whileHover={{ y: -2, transition: { duration: 0.2 } }}
              className="glass rounded-sm overflow-hidden cursor-default"
              style={{ border: '1px solid rgba(255,255,255,0.07)' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = s.border)}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)')}
            >
              {/* Header */}
              <div className="p-5 flex items-center gap-3.5" style={{ background: s.bg, borderBottom: `1px solid ${s.border}` }}>
                <div className="w-9 h-9 hex-shape flex items-center justify-center flex-shrink-0"
                  style={{ background: s.bg, border: `1px solid ${s.border}` }}>
                  <Component size={15} style={{ color: s.text }} />
                </div>
                <div>
                  <h3 className="font-display text-[1rem] text-white uppercase tracking-wide leading-none">{syn.trait}</h3>
                  <p className="text-[8px] font-bold uppercase tracking-widest mt-0.5" style={{ color: s.text }}>{syn.level} Tier</p>
                </div>
              </div>

              <div className="p-5">
                <p className="text-white/48 text-[12px] leading-[1.7] mb-4">{syn.desc}</p>
                <p className="text-[7.5px] font-bold text-white/28 uppercase tracking-[0.25em] mb-2.5">Champions (Stack)</p>
                <div className="flex flex-wrap gap-1.5">
                  {syn.champions.map(c => (
                    <div key={c} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                      style={{ background: s.bg, border: `1px solid ${s.border}` }}>
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: s.dot }} />
                      <span className="text-[10.5px] text-white/75 font-medium">{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
