'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { content } from './contentConfig';

/* ============================================================
   HEXTECH PANEL — Riot-style card with corner ornaments
   ============================================================ */
const HextechPanel = ({ children, className = '', hover = true, teal = false, style = {} }) => {
  const borderColor = teal ? 'rgba(10,200,185,0.35)' : 'rgba(120,90,40,0.55)';
  const hoverBorder = teal ? 'rgba(10,200,185,0.75)' : 'rgba(200,170,110,0.75)';
  const hoverShadow = teal
    ? '0 0 24px rgba(10,200,185,0.12), inset 0 0 24px rgba(10,200,185,0.04)'
    : '0 0 24px rgba(200,170,110,0.12), inset 0 0 24px rgba(200,170,110,0.04)';
  const cornerColor = teal ? '#0AC8B9' : '#C8AA6E';

  return (
    <motion.div
      className={className}
      style={{
        position: 'relative',
        background: 'linear-gradient(135deg, #0A1428 0%, #060D1A 100%)',
        border: `1px solid ${borderColor}`,
        ...style,
      }}
      whileHover={
        hover
          ? { borderColor: hoverBorder, boxShadow: hoverShadow, transition: { duration: 0.25 } }
          : undefined
      }
    >
      {/* Four corner ornaments */}
      <span style={{ position: 'absolute', top: -1, left: -1, width: 12, height: 12, borderTop: `2px solid ${cornerColor}`, borderLeft: `2px solid ${cornerColor}`, pointerEvents: 'none' }} />
      <span style={{ position: 'absolute', top: -1, right: -1, width: 12, height: 12, borderTop: `2px solid ${cornerColor}`, borderRight: `2px solid ${cornerColor}`, pointerEvents: 'none' }} />
      <span style={{ position: 'absolute', bottom: -1, left: -1, width: 12, height: 12, borderBottom: `2px solid ${cornerColor}`, borderLeft: `2px solid ${cornerColor}`, pointerEvents: 'none' }} />
      <span style={{ position: 'absolute', bottom: -1, right: -1, width: 12, height: 12, borderBottom: `2px solid ${cornerColor}`, borderRight: `2px solid ${cornerColor}`, pointerEvents: 'none' }} />
      {children}
    </motion.div>
  );
};

/* ============================================================
   SECTION HEADER — decorative flanked title
   ============================================================ */
const SectionHeader = ({ title, subtitle }) => (
  <div style={{ marginBottom: 32 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, transparent, #785A28)' }} />
      {/* Diamond accent */}
      <div style={{ width: 5, height: 5, background: '#C89B3C', transform: 'rotate(45deg)', flexShrink: 0 }} />
      <h2
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.28em',
          color: '#C89B3C',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}
      >
        {title}
      </h2>
      <div style={{ width: 5, height: 5, background: '#C89B3C', transform: 'rotate(45deg)', flexShrink: 0 }} />
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(to left, transparent, #785A28)' }} />
    </div>
    {subtitle && (
      <p
        style={{
          textAlign: 'center',
          marginTop: 8,
          fontSize: 12,
          letterSpacing: '0.15em',
          color: '#3C3C41',
          fontFamily: "'Rajdhani', sans-serif",
          textTransform: 'uppercase',
        }}
      >
        {subtitle}
      </p>
    )}
  </div>
);

/* ============================================================
   PAGE TRANSITION VARIANTS
   ============================================================ */
const pageVariants = {
  hidden:  { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.22, ease: 'easeIn' } },
};

/* ============================================================
   PORTFOLIO — MAIN COMPONENT
   ============================================================ */
const Portfolio = () => {
  const [activeTab, setActiveTab]         = useState('hero');
  const [expandedProject, setExpandedProject] = useState(null);

  const tabs = [
    { id: 'hero',     label: 'Profile'  },
    { id: 'about',    label: 'Origin'   },
    { id: 'projects', label: 'Arsenal'  },
    { id: 'product',  label: 'Strategy' },
    { id: 'traits',   label: 'Abilities'},
    { id: 'contact',  label: 'Summon'   },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#010A13',
        color: '#F0E6D3',
        fontFamily: "'Rajdhani', sans-serif",
      }}
    >
      {/* ── Ambient Background ── */}
      <div
        aria-hidden="true"
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}
      >
        {/* Teal orb — top left */}
        <motion.div
          style={{
            position: 'absolute', top: '8%', left: '3%',
            width: 700, height: 700, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(10,200,185,0.035) 0%, transparent 65%)',
            filter: 'blur(60px)',
          }}
          animate={{ x: [0, 40, 0], y: [0, 24, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Gold orb — bottom right */}
        <motion.div
          style={{
            position: 'absolute', bottom: '5%', right: '3%',
            width: 600, height: 600, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(200,170,110,0.04) 0%, transparent 65%)',
            filter: 'blur(60px)',
          }}
          animate={{ x: [0, -36, 0], y: [0, -20, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Subtle gold grid */}
        <div
          style={{
            position: 'absolute', inset: 0,
            backgroundImage:
              'linear-gradient(rgba(200,170,110,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(200,170,110,0.018) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      {/* ── Main Container ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: 1080,
          margin: '0 auto',
          padding: 'clamp(32px, 5vw, 60px) clamp(16px, 4vw, 32px)',
        }}
      >
        {/* ══════════════════════════════════════════
            HEADER
        ══════════════════════════════════════════ */}
        <motion.header
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          {/* Eyebrow */}
          <p
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: 11,
              letterSpacing: '0.32em',
              color: '#0AC8B9',
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            RIOT GAMES — PRODUCT &amp; ENGINEERING
          </p>

          {/* Name */}
          <h1
            className="shimmer-text"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 'clamp(34px, 6vw, 58px)',
              fontWeight: 700,
              letterSpacing: '0.07em',
              lineHeight: 1.1,
              marginBottom: 10,
            }}
          >
            {content.header.name}
          </h1>

          {/* Title */}
          <p
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: 14,
              letterSpacing: '0.18em',
              color: '#A09B8C',
              textTransform: 'uppercase',
            }}
          >
            {content.header.title}
          </p>

          {/* Decorative divider */}
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: 14,
              maxWidth: 360, margin: '22px auto 0',
            }}
          >
            <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, transparent, #785A28)' }} />
            <div style={{ width: 7, height: 7, background: '#C8AA6E', transform: 'rotate(45deg)', boxShadow: '0 0 8px rgba(200,170,110,0.5)' }} />
            <div style={{ flex: 1, height: 1, background: 'linear-gradient(to left, transparent, #785A28)' }} />
          </div>
        </motion.header>

        {/* ══════════════════════════════════════════
            NAVIGATION
        ══════════════════════════════════════════ */}
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 2,
            marginBottom: 44,
            borderBottom: '1px solid rgba(120,90,40,0.3)',
          }}
          aria-label="Portfolio navigation"
        >
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`lol-nav-btn${activeTab === id ? ' active' : ''}`}
              style={{ color: activeTab === id ? '#C8AA6E' : '#5B5A56' }}
              aria-current={activeTab === id ? 'page' : undefined}
            >
              {label}
            </button>
          ))}
        </motion.nav>

        {/* ══════════════════════════════════════════
            CONTENT SECTIONS
        ══════════════════════════════════════════ */}
        <AnimatePresence mode="wait">

          {/* ─────────────────────────────────────
              HERO / PROFILE
          ───────────────────────────────────── */}
          {activeTab === 'hero' && (
            <motion.section
              key="hero"
              variants={pageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
            >
              <HextechPanel style={{ padding: 'clamp(24px, 4vw, 40px)' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: 40,
                    alignItems: 'center',
                  }}
                >
                  {/* Left — Summoner info */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    <div>
                      <p
                        style={{
                          fontFamily: "'Rajdhani', sans-serif",
                          fontSize: 11,
                          letterSpacing: '0.26em',
                          color: '#0AC8B9',
                          textTransform: 'uppercase',
                          marginBottom: 10,
                        }}
                      >
                        SUMMONER PROFILE
                      </p>
                      <h2
                        style={{
                          fontFamily: "'Cinzel', serif",
                          fontSize: 'clamp(20px, 3vw, 28px)',
                          fontWeight: 700,
                          color: '#F0E6D3',
                          marginBottom: 10,
                        }}
                      >
                        {content.hero.leagueUsername}
                      </h2>
                      {/* Rank badge */}
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 9,
                          padding: '5px 16px',
                          background: 'rgba(200,170,110,0.08)',
                          border: '1px solid rgba(200,170,110,0.3)',
                        }}
                      >
                        <div
                          style={{
                            width: 7, height: 7,
                            background: '#C8AA6E',
                            borderRadius: '50%',
                            boxShadow: '0 0 8px rgba(200,170,110,0.8)',
                          }}
                        />
                        <span
                          style={{
                            fontFamily: "'Rajdhani', sans-serif",
                            fontWeight: 700,
                            fontSize: 15,
                            letterSpacing: '0.1em',
                            color: '#C8AA6E',
                          }}
                        >
                          {content.hero.leagueRank}
                        </span>
                      </div>
                    </div>

                    {/* Stats grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                      {content.hero.stats.map((stat, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                          style={{
                            background: 'rgba(0,0,0,0.35)',
                            border: '1px solid rgba(120,90,40,0.35)',
                            padding: '14px 8px',
                            textAlign: 'center',
                          }}
                        >
                          <p
                            style={{
                              fontFamily: "'Cinzel', serif",
                              fontSize: 22,
                              fontWeight: 700,
                              color: '#C8AA6E',
                              lineHeight: 1,
                              marginBottom: 8,
                            }}
                          >
                            {stat.value}
                          </p>
                          <p
                            style={{
                              fontSize: 10,
                              letterSpacing: '0.14em',
                              color: '#5B5A56',
                              textTransform: 'uppercase',
                              fontFamily: "'Rajdhani', sans-serif",
                            }}
                          >
                            {stat.label}
                          </p>
                        </motion.div>
                      ))}
                    </div>

                    {/* Multi-game ranking */}
                    <div style={{ borderTop: '1px solid rgba(120,90,40,0.25)', paddingTop: 20 }}>
                      <p
                        style={{
                          fontSize: 11,
                          letterSpacing: '0.22em',
                          color: '#0AC8B9',
                          textTransform: 'uppercase',
                          marginBottom: 14,
                          fontFamily: "'Rajdhani', sans-serif",
                          fontWeight: 700,
                        }}
                      >
                        MULTI-GAME RANKING
                      </p>
                      {content.hero.otherRanks.map((rank, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '9px 0',
                            borderBottom: '1px solid rgba(120,90,40,0.15)',
                          }}
                        >
                          <span style={{ fontSize: 14, color: '#A09B8C', fontFamily: "'Rajdhani', sans-serif" }}>
                            {rank.game}
                          </span>
                          <span
                            style={{
                              fontSize: 14,
                              fontWeight: 700,
                              color: '#C8AA6E',
                              fontFamily: "'Rajdhani', sans-serif",
                              letterSpacing: '0.06em',
                            }}
                          >
                            {rank.rank}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Right — Rank emblem */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.82 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    style={{ display: 'flex', justifyContent: 'center' }}
                  >
                    <div style={{ position: 'relative', width: '100%', maxWidth: 280 }}>
                      {/* Ambient glow behind image */}
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute', inset: -24,
                          background: 'radial-gradient(circle, rgba(200,170,110,0.12) 0%, transparent 70%)',
                          borderRadius: '50%',
                          filter: 'blur(20px)',
                        }}
                      />
                      <div
                        style={{
                          position: 'relative',
                          border: '1px solid rgba(200,170,110,0.35)',
                          background: '#0A1428',
                          aspectRatio: '1',
                          overflow: 'hidden',
                        }}
                      >
                        <img
                          src={content.hero.rankImage}
                          alt={`${content.hero.leagueRank} rank emblem`}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                        {/* Scanline overlay */}
                        <div
                          aria-hidden="true"
                          style={{
                            position: 'absolute', inset: 0,
                            background:
                              'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.04) 3px, rgba(0,0,0,0.04) 4px)',
                            pointerEvents: 'none',
                          }}
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </HextechPanel>

              {/* Call to explore */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
                style={{
                  textAlign: 'center',
                  fontSize: 11,
                  color: '#3C3C41',
                  letterSpacing: '0.18em',
                  fontFamily: "'Rajdhani', sans-serif",
                  textTransform: 'uppercase',
                }}
              >
                NAVIGATE THE TABS ABOVE TO EXPLORE MY JOURNEY, ARSENAL &amp; STRATEGY
              </motion.p>
            </motion.section>
          )}

          {/* ─────────────────────────────────────
              ABOUT / ORIGIN
          ───────────────────────────────────── */}
          {activeTab === 'about' && (
            <motion.section
              key="about"
              variants={pageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ display: 'flex', flexDirection: 'column', gap: 28 }}
            >
              {/* Narrative */}
              <HextechPanel style={{ padding: 'clamp(24px, 4vw, 40px)' }}>
                <SectionHeader title={content.about.title} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  {content.about.narrative.map((para, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      style={{
                        fontSize: 16,
                        lineHeight: 1.75,
                        color: '#A09B8C',
                        fontFamily: "'Rajdhani', sans-serif",
                      }}
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>
              </HextechPanel>

              {/* Journey timeline */}
              <div>
                <SectionHeader title="JOURNEY" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                  {content.about.journey.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      style={{ display: 'flex', gap: 20 }}
                    >
                      {/* Timeline spine */}
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          flexShrink: 0,
                          paddingTop: 2,
                        }}
                      >
                        <div
                          style={{
                            width: 10, height: 10,
                            background: '#C8AA6E',
                            transform: 'rotate(45deg)',
                            flexShrink: 0,
                            boxShadow: '0 0 8px rgba(200,170,110,0.5)',
                          }}
                        />
                        {i < content.about.journey.length - 1 && (
                          <div
                            style={{
                              width: 1, flex: 1, minHeight: 32,
                              background: 'linear-gradient(to bottom, #785A28, transparent)',
                              margin: '4px 0',
                            }}
                          />
                        )}
                      </div>
                      {/* Content */}
                      <div style={{ paddingBottom: 28, paddingTop: 0 }}>
                        <p
                          style={{
                            fontFamily: "'Cinzel', serif",
                            fontSize: 13,
                            fontWeight: 600,
                            color: '#C8AA6E',
                            letterSpacing: '0.04em',
                            marginBottom: 8,
                          }}
                        >
                          {item.phase}
                        </p>
                        <p style={{ fontSize: 15, lineHeight: 1.65, color: '#A09B8C', fontFamily: "'Rajdhani', sans-serif" }}>
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Riot connection */}
              <HextechPanel teal style={{ padding: 'clamp(24px, 4vw, 40px)' }}>
                <SectionHeader title="RIOT GAMES CONNECTION" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {content.about.riotConnection.map((text, i) => (
                    <p
                      key={i}
                      style={{ fontSize: 15, lineHeight: 1.75, color: '#A09B8C', fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      {text}
                    </p>
                  ))}
                </div>
              </HextechPanel>

              {/* Competitive achievements */}
              {content.about.achievements && (
                <div>
                  <SectionHeader title="COMPETITIVE ACHIEVEMENTS" />
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                      gap: 12,
                    }}
                  >
                    {content.about.achievements.map((a, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <HextechPanel style={{ padding: '20px 22px', height: '100%' }}>
                          <p
                            style={{
                              fontFamily: "'Cinzel', serif",
                              fontSize: 13,
                              fontWeight: 600,
                              color: '#C8AA6E',
                              marginBottom: 10,
                              lineHeight: 1.4,
                            }}
                          >
                            {a.title}
                          </p>
                          <p style={{ fontSize: 14, color: '#5B5A56', lineHeight: 1.55, fontFamily: "'Rajdhani', sans-serif" }}>
                            {a.description}
                          </p>
                        </HextechPanel>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.section>
          )}

          {/* ─────────────────────────────────────
              PROJECTS / ARSENAL
          ───────────────────────────────────── */}
          {activeTab === 'projects' && (
            <motion.section
              key="projects"
              variants={pageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <SectionHeader title="ARSENAL" subtitle="TOOLS BUILT IN THE FIELD" />

              {content.projects.map((project, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <HextechPanel hover={false} style={{ overflow: 'hidden' }}>

                    {/* Project header button */}
                    <button
                      onClick={() => setExpandedProject(expandedProject === idx ? null : idx)}
                      style={{
                        width: '100%',
                        padding: 'clamp(20px, 3vw, 30px) clamp(20px, 3vw, 32px)',
                        textAlign: 'left',
                        cursor: 'pointer',
                        background: 'transparent',
                        border: 'none',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: 16,
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <h3
                          style={{
                            fontFamily: "'Cinzel', serif",
                            fontSize: 'clamp(16px, 2.5vw, 20px)',
                            fontWeight: 700,
                            color: '#F0E6D3',
                            marginBottom: 6,
                          }}
                        >
                          {project.name}
                        </h3>
                        <p
                          style={{
                            fontSize: 11,
                            letterSpacing: '0.18em',
                            color: '#C89B3C',
                            textTransform: 'uppercase',
                            fontFamily: "'Rajdhani', sans-serif",
                            fontWeight: 700,
                            marginBottom: 10,
                          }}
                        >
                          {project.tagline}
                        </p>
                        <p style={{ fontSize: 15, color: '#5B5A56', fontFamily: "'Rajdhani', sans-serif", lineHeight: 1.55 }}>
                          {project.summary}
                        </p>
                      </div>
                      {/* Chevron icon */}
                      <motion.div
                        animate={{ rotate: expandedProject === idx ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ flexShrink: 0, marginTop: 4 }}
                        aria-hidden="true"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M3 5.5L8 10.5L13 5.5" stroke="#785A28" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </motion.div>
                    </button>

                    {/* Expanded details */}
                    <AnimatePresence>
                      {expandedProject === idx && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35 }}
                          style={{
                            borderTop: '1px solid rgba(120,90,40,0.3)',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              padding: 'clamp(20px, 3vw, 30px) clamp(20px, 3vw, 32px)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 28,
                            }}
                          >
                            {/* Image + P/I/S */}
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                                gap: 28,
                              }}
                            >
                              {project.image && (
                                <div
                                  style={{
                                    border: '1px solid rgba(120,90,40,0.3)',
                                    overflow: 'hidden',
                                    background: '#0A1428',
                                  }}
                                >
                                  <img
                                    src={project.image}
                                    alt={project.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                  />
                                </div>
                              )}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                                {[
                                  { label: 'PROBLEM',  value: project.problem,  color: '#0AC8B9' },
                                  { label: 'INSIGHT',  value: project.insight,  color: '#0AC8B9' },
                                  { label: 'SOLUTION', value: project.solution, color: '#0AC8B9' },
                                ]
                                  .filter((f) => f.value)
                                  .map(({ label, value, color }) => (
                                    <div key={label}>
                                      <p
                                        style={{
                                          fontSize: 10,
                                          letterSpacing: '0.22em',
                                          color,
                                          textTransform: 'uppercase',
                                          fontFamily: "'Rajdhani', sans-serif",
                                          fontWeight: 700,
                                          marginBottom: 7,
                                        }}
                                      >
                                        {label}
                                      </p>
                                      <p style={{ fontSize: 14, lineHeight: 1.65, color: '#A09B8C', fontFamily: "'Rajdhani', sans-serif" }}>
                                        {value}
                                      </p>
                                    </div>
                                  ))}
                              </div>
                            </div>

                            {/* Impact + Tech */}
                            <div
                              style={{
                                borderTop: '1px solid rgba(120,90,40,0.2)',
                                paddingTop: 24,
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                                gap: 28,
                              }}
                            >
                              {project.impact && (
                                <div>
                                  <p
                                    style={{
                                      fontSize: 10,
                                      letterSpacing: '0.22em',
                                      color: '#C8AA6E',
                                      fontFamily: "'Rajdhani', sans-serif",
                                      fontWeight: 700,
                                      marginBottom: 14,
                                      textTransform: 'uppercase',
                                    }}
                                  >
                                    IMPACT
                                  </p>
                                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    {project.impact.map((item, i) => (
                                      <li
                                        key={i}
                                        style={{
                                          display: 'flex',
                                          gap: 10,
                                          fontSize: 14,
                                          color: '#A09B8C',
                                          fontFamily: "'Rajdhani', sans-serif",
                                          lineHeight: 1.55,
                                        }}
                                      >
                                        <span aria-hidden="true" style={{ color: '#C8AA6E', flexShrink: 0, marginTop: 3 }}>
                                          <svg width="7" height="7" viewBox="0 0 7 7">
                                            <rect x="0.5" y="0.5" width="6" height="6" fill="#C8AA6E" transform="rotate(45 3.5 3.5)" />
                                          </svg>
                                        </span>
                                        {item}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {project.tech && (
                                <div>
                                  <p
                                    style={{
                                      fontSize: 10,
                                      letterSpacing: '0.22em',
                                      color: '#C8AA6E',
                                      fontFamily: "'Rajdhani', sans-serif",
                                      fontWeight: 700,
                                      marginBottom: 14,
                                      textTransform: 'uppercase',
                                    }}
                                  >
                                    TECH STACK
                                  </p>
                                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                    {project.tech.map((t, i) => (
                                      <span key={i} className="lol-tag-gold" style={{ display: 'inline-block' }}>
                                        {t}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Lessons learned */}
                            {project.lessonsLearned && (
                              <div style={{ borderTop: '1px solid rgba(120,90,40,0.2)', paddingTop: 24 }}>
                                <p
                                  style={{
                                    fontSize: 10,
                                    letterSpacing: '0.22em',
                                    color: '#0AC8B9',
                                    fontFamily: "'Rajdhani', sans-serif",
                                    fontWeight: 700,
                                    marginBottom: 14,
                                    textTransform: 'uppercase',
                                  }}
                                >
                                  LESSONS LEARNED
                                </p>
                                <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                  {project.lessonsLearned.map((lesson, i) => (
                                    <li
                                      key={i}
                                      style={{
                                        display: 'flex',
                                        gap: 10,
                                        fontSize: 14,
                                        color: '#A09B8C',
                                        fontFamily: "'Rajdhani', sans-serif",
                                        lineHeight: 1.55,
                                      }}
                                    >
                                      <span style={{ color: '#0AC8B9', flexShrink: 0 }} aria-hidden="true">→</span>
                                      {lesson}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Links */}
                            {project.links && (
                              <div
                                style={{
                                  borderTop: '1px solid rgba(120,90,40,0.2)',
                                  paddingTop: 24,
                                  display: 'flex',
                                  gap: 12,
                                  flexWrap: 'wrap',
                                }}
                              >
                                {project.links.map((link, i) => (
                                  <a
                                    key={i}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                      padding: '8px 22px',
                                      border: '1px solid #785A28',
                                      color: '#C8AA6E',
                                      fontSize: 12,
                                      fontFamily: "'Rajdhani', sans-serif",
                                      fontWeight: 700,
                                      letterSpacing: '0.1em',
                                      textDecoration: 'none',
                                      textTransform: 'uppercase',
                                      transition: 'all 0.2s',
                                      cursor: 'pointer',
                                      display: 'inline-block',
                                    }}
                                    onMouseEnter={(e) => {
                                      e.currentTarget.style.background = 'rgba(200,170,110,0.1)';
                                      e.currentTarget.style.borderColor = '#C8AA6E';
                                    }}
                                    onMouseLeave={(e) => {
                                      e.currentTarget.style.background = 'transparent';
                                      e.currentTarget.style.borderColor = '#785A28';
                                    }}
                                  >
                                    {link.label}
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </HextechPanel>
                </motion.div>
              ))}
            </motion.section>
          )}

          {/* ─────────────────────────────────────
              PRODUCT THINKING / STRATEGY
          ───────────────────────────────────── */}
          {activeTab === 'product' && (
            <motion.section
              key="product"
              variants={pageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <SectionHeader title="STRATEGY" subtitle="PRODUCT THINKING &amp; ANALYSIS" />

              {content.productThinking.articles.map((article, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <HextechPanel style={{ padding: 'clamp(20px, 3vw, 30px)' }}>
                    <h3
                      style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: 'clamp(14px, 2vw, 17px)',
                        fontWeight: 600,
                        color: '#F0E6D3',
                        marginBottom: 14,
                        lineHeight: 1.45,
                      }}
                    >
                      {article.title}
                    </h3>
                    <p
                      style={{
                        fontSize: 15,
                        lineHeight: 1.78,
                        color: '#A09B8C',
                        fontFamily: "'Rajdhani', sans-serif",
                        marginBottom: 18,
                      }}
                    >
                      {article.content}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {article.tags?.map((tag, j) => (
                        <span key={j} className="lol-tag">{tag}</span>
                      ))}
                    </div>
                  </HextechPanel>
                </motion.div>
              ))}
            </motion.section>
          )}

          {/* ─────────────────────────────────────
              TRAITS / ABILITIES
          ───────────────────────────────────── */}
          {activeTab === 'traits' && (
            <motion.section
              key="traits"
              variants={pageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <SectionHeader title="ABILITIES" subtitle="CORE STRENGTHS &amp; SPECIALIZATIONS" />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
                  gap: 14,
                }}
              >
                {content.traits.map((trait, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.08 }}
                    style={{ height: '100%' }}
                  >
                    <HextechPanel style={{ padding: '22px 24px', height: '100%' }}>
                      {/* Ability title row */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                        <div
                          aria-hidden="true"
                          style={{
                            width: 8, height: 8,
                            background: '#C8AA6E',
                            transform: 'rotate(45deg)',
                            flexShrink: 0,
                            boxShadow: '0 0 8px rgba(200,170,110,0.5)',
                          }}
                        />
                        <h3
                          style={{
                            fontFamily: "'Cinzel', serif",
                            fontSize: 14,
                            fontWeight: 700,
                            color: '#C8AA6E',
                            letterSpacing: '0.04em',
                          }}
                        >
                          {trait.name}
                        </h3>
                      </div>
                      <p
                        style={{
                          fontSize: 14,
                          lineHeight: 1.68,
                          color: '#A09B8C',
                          fontFamily: "'Rajdhani', sans-serif",
                          marginBottom: 16,
                        }}
                      >
                        {trait.description}
                      </p>
                      {trait.tags && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                          {trait.tags.map((tag, j) => (
                            <span key={j} className="lol-tag">{tag}</span>
                          ))}
                        </div>
                      )}
                    </HextechPanel>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* ─────────────────────────────────────
              CONTACT / SUMMON
          ───────────────────────────────────── */}
          {activeTab === 'contact' && (
            <motion.section
              key="contact"
              variants={pageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
            >
              {/* Main contact panel */}
              <HextechPanel style={{ padding: 'clamp(32px, 5vw, 56px)', textAlign: 'center' }}>
                <SectionHeader title="SUMMON" />
                <p
                  style={{
                    fontSize: 16,
                    lineHeight: 1.75,
                    color: '#A09B8C',
                    fontFamily: "'Rajdhani', sans-serif",
                    maxWidth: 540,
                    margin: '0 auto 32px',
                  }}
                >
                  {content.contact.message}
                </p>

                {/* Contact links */}
                <div
                  style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginBottom: 28 }}
                >
                  {content.contact.links.map((link, i) => (
                    <motion.a
                      key={i}
                      href={link.url}
                      target={link.external ? '_blank' : '_self'}
                      rel={link.external ? 'noopener noreferrer' : ''}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      style={{
                        padding: '10px 28px',
                        border: '1px solid #785A28',
                        color: '#C8AA6E',
                        fontFamily: "'Rajdhani', sans-serif",
                        fontWeight: 700,
                        fontSize: 13,
                        letterSpacing: '0.12em',
                        textDecoration: 'none',
                        textTransform: 'uppercase',
                        transition: 'all 0.2s',
                        cursor: 'pointer',
                        display: 'inline-block',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(200,170,110,0.1)';
                        e.currentTarget.style.borderColor = '#C8AA6E';
                        e.currentTarget.style.boxShadow = '0 0 14px rgba(200,170,110,0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.borderColor = '#785A28';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </div>

                {/* Resume CTA */}
                {content.contact.resumeUrl && (
                  <motion.a
                    href={content.contact.resumeUrl}
                    download
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      display: 'inline-block',
                      padding: '11px 36px',
                      background: 'linear-gradient(135deg, #785A28 0%, #C8AA6E 100%)',
                      color: '#010A13',
                      fontFamily: "'Rajdhani', sans-serif",
                      fontWeight: 700,
                      fontSize: 13,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    DOWNLOAD RESUME
                  </motion.a>
                )}
              </HextechPanel>

              {/* Social links */}
              <div>
                <SectionHeader title="FIND ME" />
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: 12,
                  }}
                >
                  {content.contact.socials?.map((social, i) => (
                    <motion.a
                      key={i}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03 }}
                      style={{ textDecoration: 'none', display: 'block', cursor: 'pointer' }}
                    >
                      <HextechPanel style={{ padding: '18px 16px', textAlign: 'center' }}>
                        <p
                          style={{
                            fontFamily: "'Cinzel', serif",
                            fontSize: 13,
                            fontWeight: 600,
                            color: '#C8AA6E',
                            marginBottom: 7,
                          }}
                        >
                          {social.name}
                        </p>
                        <p style={{ fontSize: 12, color: '#5B5A56', fontFamily: "'Rajdhani', sans-serif" }}>
                          {social.handle}
                        </p>
                      </HextechPanel>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ══════════════════════════════════════════
            FOOTER
        ══════════════════════════════════════════ */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{
            marginTop: 64,
            paddingTop: 24,
            borderTop: '1px solid rgba(120,90,40,0.2)',
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
            <div
              aria-hidden="true"
              style={{ width: 4, height: 4, background: '#463714', transform: 'rotate(45deg)' }}
            />
            <p
              style={{
                fontSize: 11,
                letterSpacing: '0.18em',
                color: '#3C3C41',
                fontFamily: "'Rajdhani', sans-serif",
                textTransform: 'uppercase',
              }}
            >
              © 2025 Justin Park — Built with passion for product and competitive excellence
            </p>
            <div
              aria-hidden="true"
              style={{ width: 4, height: 4, background: '#463714', transform: 'rotate(45deg)' }}
            />
          </div>
        </motion.footer>
      </div>
    </div>
  );
};

export default Portfolio;
