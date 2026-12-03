import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  BookOpen,
  Check,
  ClipboardCopy,
  Compass,
  Languages,
  ScrollText,
  Shield,
  Sparkles,
  Swords,
  Users,
} from 'lucide-react';
import {
  CHARACTER_CREATION_GUIDE,
  QUESTIONNAIRE_PLAIN_TEXT,
} from '../data/characterCreationData';
import { NpcAdvisorPanel } from './NpcAdvisorPanel';
import { getTownWizardAdvice } from '../data/tavernAdvisorData';
import { buildHash, isModifiedClick, normalizeSegment } from '../utils/routing';
import type { SubPathNavigateOptions } from '../App';

interface CharacterCreationViewProps {
  onExit: () => void;
  subPath?: string[];
  onNavigateSubPath?: (segments: string[], options?: SubPathNavigateOptions) => void;
}

const SECTIONS = [
  { id: 'taisykles', label: 'Taisyklės' },
  { id: 'butini-dalykai', label: '7 būtini dalykai' },
  { id: 'rases', label: 'Rasės' },
  { id: 'klases', label: 'Klasės' },
  { id: 'kilmes', label: 'Kilmės' },
  { id: 'kalbos', label: 'Kalbos' },
  { id: 'anketa', label: 'Anketa' },
] as const;

type SectionId = (typeof SECTIONS)[number]['id'];

export const CharacterCreationView: React.FC<CharacterCreationViewProps> = ({
  onExit,
  subPath = [],
  onNavigateSubPath,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const initialSection = useRef<SectionId | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId>(() => {
    const first = subPath[0] ? normalizeSegment(subPath[0]) : '';
    const match = SECTIONS.find((s) => s.id === first);
    if (match) {
      initialSection.current = match.id;
      return match.id;
    }
    return 'taisykles';
  });
  const [copied, setCopied] = useState(false);

  // Scroll to deep-linked section when subPath changes (e.g. direct link or Back/Forward)
  useEffect(() => {
    const first = subPath[0] ? normalizeSegment(subPath[0]) : '';
    const match = SECTIONS.find((s) => s.id === first);
    if (match) {
      setActiveSection(match.id);
      const el = document.getElementById(match.id);
      if (el) {
        el.scrollIntoView({
          behavior: initialSection.current ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      initialSection.current = null;
    }
  }, [subPath]);

  // Escape key returns to town
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onExit]);

  // Track active section while scrolling
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const containerTop = container.getBoundingClientRect().top;
      const isAtBottom =
        container.scrollTop + container.clientHeight >= container.scrollHeight - 40;

      if (isAtBottom) {
        setActiveSection(SECTIONS[SECTIONS.length - 1].id);
        return;
      }

      const threshold = Math.max(160, container.clientHeight * 0.32);
      let current: SectionId = SECTIONS[0].id;

      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const offset = el.getBoundingClientRect().top - containerTop;
        if (offset <= threshold) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: SectionId) => {
    setActiveSection(id);
    onNavigateSubPath?.([id]);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    onNavigateSubPath?.([]);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyQuestionnaire = async () => {
    try {
      await navigator.clipboard.writeText(QUESTIONNAIRE_PLAIN_TEXT);
      setCopied(true);
    } catch {
      // Fallback for non-HTTPS contexts
      const textarea = document.createElement('textarea');
      textarea.value = QUESTIONNAIRE_PLAIN_TEXT;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2500);
  };

  const guide = CHARACTER_CREATION_GUIDE;

  return (
    <div
      ref={scrollContainerRef}
      className="relative w-screen h-dvh-safe overflow-y-auto bg-[#15120f] text-[#221912] font-readable select-text"
    >
      {/* Subtle ambient background vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(180, 120, 42, 0.14) 0%, transparent 65%)',
        }}
      />

      {/* Sticky Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-amber-900/40 bg-[#171310]/95 backdrop-blur-md shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-lg bg-amber-950/70 hover:bg-amber-900/80 border border-amber-500/40 text-amber-100 text-xs sm:text-sm font-medium transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-amber-300" />
              <span>Grįžti į miestelį</span>
            </button>

            <span className="sm:hidden font-display text-xs font-bold text-amber-200/90 tracking-wide truncate">
              {guide.settingLabel}
            </span>
          </div>

          {/* Section Quick-Jump Navigation (with edge fade cues when horizontally scrollable) */}
          <div className="relative min-w-0 max-w-full">
            <div
              aria-hidden="true"
              className="sm:hidden pointer-events-none absolute inset-y-0 left-0 w-4 z-10 bg-gradient-to-r from-[#171310] to-transparent"
            />
            <nav
              aria-label="Skyrių navigacija"
              className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full py-0.5 px-1 sm:px-0"
            >
              {SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={buildHash('character_creation', [sec.id])}
                    onClick={(e) => {
                      if (isModifiedClick(e)) return;
                      e.preventDefault();
                      scrollToSection(sec.id);
                    }}
                    className={`no-underline px-2.5 py-1 rounded-md text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                      isActive
                        ? 'bg-amber-500/20 text-amber-200 border border-amber-400/50'
                        : 'text-stone-300 hover:text-amber-100 hover:bg-stone-800/70 border border-transparent'
                    }`}
                  >
                    {sec.label}
                  </a>
                );
              })}
            </nav>
            <div
              aria-hidden="true"
              className="sm:hidden pointer-events-none absolute inset-y-0 right-0 w-6 z-10 bg-gradient-to-l from-[#171310] via-[#171310]/80 to-transparent"
            />
          </div>
        </div>
      </header>

      {/* Main Centered Reading Document */}
      <div className="relative z-10 max-w-5xl mx-auto px-3 sm:px-6 py-6 sm:py-10">
        <article className="rounded-2xl bg-[#faf6ec] border border-[#d9c9aa] shadow-[0_24px_70px_rgba(0,0,0,0.65)] overflow-hidden">
          {/* Document Hero Header */}
          <div className="px-6 sm:px-10 md:px-12 pt-8 sm:pt-10 pb-7 bg-gradient-to-b from-[#f3ead6] to-[#faf6ec] border-b border-[#e4d7bd]">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8a5519] mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-[#a4661d]" />
              <span>{guide.settingLabel}</span>
              <span className="text-[#c4ad86]">•</span>
              <span>D&amp;D 5e (2014)</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#1d140c] tracking-tight leading-tight">
              {guide.title}
            </h1>

            {/* Brief 1-sentence wizard lead-in (keeps town wizard connection, minimal dialogue) */}
            <div className="mt-4 pl-4 border-l-[3px] border-[#b47b31] text-sm sm:text-[15px] text-[#4b3a29] leading-relaxed">
              {guide.wizardLead}
            </div>
          </div>

          {/* Document Body */}
          <div className="px-6 sm:px-10 md:px-12 py-8 sm:py-10 space-y-12 sm:space-y-14">
            {/* =========================================================== */}
            {/* 1. TAISYKLĖS                                                */}
            {/* =========================================================== */}
            <section id="taisykles" className="scroll-mt-28 md:scroll-mt-24">
              <SectionHeading
                icon={<BookOpen className="w-5 h-5" />}
                title="Taisyklės"
              />

              {/* At-a-glance highlight pills */}
              <div className="flex flex-wrap gap-2 mb-5">
                {guide.rules.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-[13px] font-semibold bg-[#efe4cc] text-[#4d3213] border border-[#dcc8a0]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="space-y-3.5 text-[15.5px] sm:text-base leading-[1.7] text-[#2b2016]">
                {guide.rules.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>

            <Divider />

            {/* =========================================================== */}
            {/* 2. KĄ TURI TURĖTI KIEKVIENAS VEIKĖJAS                       */}
            {/* =========================================================== */}
            <section id="butini-dalykai" className="scroll-mt-28 md:scroll-mt-24">
              <SectionHeading
                icon={<Compass className="w-5 h-5" />}
                title="Ką turi turėti kiekvienas veikėjas"
              />
              <p className="text-[15.5px] sm:text-base text-[#4d3c2c] leading-relaxed mb-6">
                {guide.requirementsLead}
              </p>

              <ol className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {guide.requirements.map((req) => (
                  <li
                    key={req.number}
                    className={`flex items-start gap-3.5 p-4 rounded-xl bg-[#f4ede0]/85 border border-[#e3d5ba] ${
                      req.number === 7 ? 'md:col-span-2' : ''
                    }`}
                  >
                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#2f4f38] text-[#faf6ec] font-display text-sm font-bold shrink-0 mt-0.5">
                      {req.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-[15.5px] text-[#1d140c] leading-snug mb-1 font-readable">
                        {req.title}
                      </h3>
                      <p className="text-sm sm:text-[14.5px] text-[#4d3c2c] leading-relaxed">
                        {req.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <Divider />

            {/* =========================================================== */}
            {/* 3. RASĖS                                                    */}
            {/* =========================================================== */}
            <section id="rases" className="scroll-mt-28 md:scroll-mt-24">
              <SectionHeading
                icon={<Users className="w-5 h-5" />}
                title="Rasės"
              />
              <p className="text-[15.5px] sm:text-base text-[#4d3c2c] leading-relaxed mb-5">
                {guide.racesLead}
              </p>

              {/* Mobile Stacked Cards */}
              <div className="md:hidden space-y-2.5">
                {guide.races.map((row) => (
                  <div
                    key={row.race5e}
                    className={`p-4 rounded-xl border ${
                      row.isDefault
                        ? 'bg-[#edf4ec] border-[#bfd7bd]'
                        : 'bg-white/70 border-[#dfd1b5]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="font-semibold text-[15px] text-[#1d140c]">
                        {row.race5e}
                      </span>
                      {row.isDefault && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#2f4f38] text-[#faf6ec]">
                          Numatytoji
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-medium text-[#2b2016] leading-relaxed">
                      {row.inCampaign}
                    </div>
                    <div className="text-xs text-[#5d4935] mt-1 leading-relaxed">
                      {row.note}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto rounded-xl border border-[#dfd1b5] bg-white/60">
                <table className="w-full text-left border-collapse text-sm sm:text-[15px]">
                  <thead>
                    <tr className="bg-[#efe5cf] text-[#3a2815] border-b border-[#d8c6a2]">
                      <th className="py-3 px-4 font-semibold w-[24%]">5e rasė</th>
                      <th className="py-3 px-4 font-semibold w-[38%]">Kampanijoje</th>
                      <th className="py-3 px-4 font-semibold w-[38%]">Pastaba</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e7dcc6]">
                    {guide.races.map((row) => (
                      <tr
                        key={row.race5e}
                        className={
                          row.isDefault
                            ? 'bg-[#edf4ec]/70'
                            : 'odd:bg-transparent even:bg-[#f6efe2]/60 hover:bg-[#f2e8d4]/80 transition-colors'
                        }
                      >
                        <td className="py-3 px-4 font-semibold text-[#1d140c] align-top">
                          <div className="flex flex-wrap items-center gap-2">
                            <span>{row.race5e}</span>
                            {row.isDefault && (
                              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#2f4f38] text-[#faf6ec]">
                                Numatytoji
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#2b2016] align-top leading-relaxed">
                          {row.inCampaign}
                        </td>
                        <td className="py-3 px-4 text-[#564331] align-top leading-relaxed">
                          {row.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <Divider />

            {/* =========================================================== */}
            {/* 4. KLASĖS                                                   */}
            {/* =========================================================== */}
            <section id="klases" className="scroll-mt-28 md:scroll-mt-24">
              <SectionHeading
                icon={<Swords className="w-5 h-5" />}
                title="Klasės"
              />
              <p className="text-[15.5px] sm:text-base text-[#4d3c2c] leading-relaxed mb-5">
                {guide.classesLead}
              </p>

              {/* Mobile Stacked Cards */}
              <div className="md:hidden space-y-2.5">
                {guide.classes.map((row) => (
                  <div
                    key={row.class5e}
                    className="p-3.5 rounded-xl bg-white/70 border border-[#dfd1b5]"
                  >
                    <div className="font-semibold text-[15px] text-[#1d140c]">
                      {row.class5e}
                    </div>
                    <div className="text-sm text-[#2b2016] mt-0.5 leading-relaxed">
                      {row.balticEquivalent}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto rounded-xl border border-[#dfd1b5] bg-white/60">
                <table className="w-full text-left border-collapse text-sm sm:text-[15px]">
                  <thead>
                    <tr className="bg-[#efe5cf] text-[#3a2815] border-b border-[#d8c6a2]">
                      <th className="py-3 px-4 font-semibold w-[28%] sm:w-[24%]">
                        Klasė
                      </th>
                      <th className="py-3 px-4 font-semibold">Baltų atitikmuo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e7dcc6]">
                    {guide.classes.map((row) => (
                      <tr
                        key={row.class5e}
                        className="odd:bg-transparent even:bg-[#f6efe2]/60 hover:bg-[#f2e8d4]/80 transition-colors"
                      >
                        <td className="py-3 px-4 font-semibold text-[#1d140c] align-top">
                          {row.class5e}
                        </td>
                        <td className="py-3 px-4 text-[#2b2016] align-top leading-relaxed">
                          {row.balticEquivalent}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Interactive Town Wizard Class & Level Advisor */}
              <div className="mt-6 p-4 sm:p-5 rounded-xl bg-[#f7f0df] border border-[#d6c29a] shadow-sm">
                <NpcAdvisorPanel
                  idPrefix="town-wizard-advisor"
                  theme="parchment"
                  headerTitle="Burtininko patarimas pagal tavo lygį ir klasę"
                  classContextMode="general"
                  getAdvice={getTownWizardAdvice}
                  tipsHeading="Burtininko gairės tavo klasei ir lygiui:"
                />
              </div>
            </section>

            <Divider />

            {/* =========================================================== */}
            {/* 5. KILMĖS (BACKGROUNDS)                                     */}
            {/* =========================================================== */}
            <section id="kilmes" className="scroll-mt-28 md:scroll-mt-24">
              <SectionHeading
                icon={<Shield className="w-5 h-5" />}
                title="Kilmės (backgrounds)"
              />
              <p className="text-[15.5px] sm:text-base text-[#4d3c2c] leading-relaxed mb-4">
                {guide.backgroundsLead}
              </p>

              {/* Custom Background Callout */}
              <div className="mb-6 p-4 rounded-xl bg-[#edf4ec] border border-[#c3d9c1] text-sm sm:text-[15px] text-[#223929] leading-relaxed">
                <strong className="font-semibold text-[#193020]">
                  Sava kilmė:{' '}
                </strong>
                {guide.customBackgroundNote}
              </div>

              {/* Mobile Stacked Cards */}
              <div className="md:hidden space-y-2.5">
                {guide.backgrounds.map((row) => (
                  <div
                    key={row.background5e}
                    className="p-4 rounded-xl bg-white/70 border border-[#dfd1b5] space-y-1.5"
                  >
                    <div className="font-semibold text-[15px] text-[#1d140c]">
                      {row.background5e}
                    </div>
                    <div className="text-sm text-[#2b2016] leading-relaxed">
                      {row.inSamogitia}
                    </div>
                    <div className="text-xs text-[#69441e] italic pt-1 border-t border-[#ece2cd] leading-relaxed">
                      {row.storyHook}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto rounded-xl border border-[#dfd1b5] bg-white/60">
                <table className="w-full text-left border-collapse text-sm sm:text-[15px]">
                  <thead>
                    <tr className="bg-[#efe5cf] text-[#3a2815] border-b border-[#d8c6a2]">
                      <th className="py-3 px-4 font-semibold w-[22%]">
                        Kilmė (5e)
                      </th>
                      <th className="py-3 px-4 font-semibold w-[42%]">
                        Žemaitijoje 1398 m.
                      </th>
                      <th className="py-3 px-4 font-semibold w-[36%]">
                        Kabliukas istorijai
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e7dcc6]">
                    {guide.backgrounds.map((row) => (
                      <tr
                        key={row.background5e}
                        className="odd:bg-transparent even:bg-[#f6efe2]/60 hover:bg-[#f2e8d4]/80 transition-colors"
                      >
                        <td className="py-3 px-4 font-semibold text-[#1d140c] align-top">
                          {row.background5e}
                        </td>
                        <td className="py-3 px-4 text-[#2b2016] align-top leading-relaxed">
                          {row.inSamogitia}
                        </td>
                        <td className="py-3 px-4 text-[#5a3c1d] italic align-top leading-relaxed">
                          {row.storyHook}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <Divider />

            {/* =========================================================== */}
            {/* 6. KALBOS                                                   */}
            {/* =========================================================== */}
            <section id="kalbos" className="scroll-mt-28 md:scroll-mt-24">
              <SectionHeading
                icon={<Languages className="w-5 h-5" />}
                title="Kalbos"
              />

              <div className="mb-4 p-4 rounded-xl bg-[#f3ead6] border border-[#decba7] text-[15.5px] text-[#221912]">
                <span className="font-semibold text-[#6b3f0e]">Gimtoji: </span>
                <span className="font-medium">{guide.languagesNative}</span>
              </div>

              <p className="text-sm sm:text-[15px] text-[#4d3c2c] mb-3.5">
                {guide.languagesLead}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {guide.languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="p-3.5 rounded-xl bg-[#f4ede0]/85 border border-[#e3d5ba]"
                  >
                    <div className="font-semibold text-[#1d140c] text-[15px]">
                      {lang.name}
                    </div>
                    {lang.note && (
                      <div className="text-sm text-[#5b4836] mt-0.5">
                        {lang.note}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <Divider />

            {/* =========================================================== */}
            {/* 7. VEIKĖJO ANKETA                                           */}
            {/* =========================================================== */}
            <section id="anketa" className="scroll-mt-28 md:scroll-mt-24">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <SectionHeading
                  icon={<ScrollText className="w-5 h-5" />}
                  title="Veikėjo anketa"
                  className="mb-0"
                />

                <button
                  type="button"
                  onClick={handleCopyQuestionnaire}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer shadow-sm ${
                    copied
                      ? 'bg-[#255c35] text-white border border-[#1d492a]'
                      : 'bg-[#7c4a14] hover:bg-[#663c0e] text-[#fffaf0] border border-[#5d360d]'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Nukopijuota!</span>
                    </>
                  ) : (
                    <>
                      <ClipboardCopy className="w-4 h-4" />
                      <span>Kopijuoti anketą</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[15.5px] sm:text-base text-[#4d3c2c] leading-relaxed mb-6">
                {guide.questionnaire.lead}
              </p>

              <div className="rounded-xl border border-[#d8c6a2] bg-[#f5efe2] p-5 sm:p-7 space-y-6">
                {/* Part A: Basic Character Info */}
                <div>
                  <h3 className="font-display text-base font-bold uppercase tracking-wider text-[#6e4010] mb-3">
                    Veikėjas
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm sm:text-[15px]">
                    {guide.questionnaire.basicFields.map((field) => (
                      <div
                        key={field.label}
                        className="flex items-baseline justify-between gap-3 py-1.5 border-b border-[#dfd1b5]"
                      >
                        <span className="font-medium text-[#2b2016]">
                          {field.label}
                        </span>
                        <span className="text-[#6e5a44] font-semibold">
                          {field.defaultValue || '—'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Part B: 7 Essentials */}
                <div>
                  <h3 className="font-display text-base font-bold uppercase tracking-wider text-[#6e4010] mb-3">
                    Būtina prieš pirmą sesiją
                  </h3>
                  <ul className="space-y-2 text-sm sm:text-[15px] text-[#2b2016]">
                    {guide.questionnaire.essentialsFields.map((line) => (
                      <li
                        key={line}
                        className="py-1.5 border-b border-[#dfd1b5]/80 last:border-b-0"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Part C: Appearance & Personality */}
                <div>
                  <h3 className="font-display text-base font-bold uppercase tracking-wider text-[#6e4010] mb-3">
                    Išvaizda ir būdas
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm sm:text-[15px] text-[#2b2016]">
                    {guide.questionnaire.appearanceFields.map((line) => (
                      <li
                        key={line}
                        className="py-1.5 border-b border-[#dfd1b5]/80"
                      >
                        • {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          {/* Document Footer */}
          <footer className="px-6 sm:px-10 md:px-12 py-5 bg-[#f2e9d6] border-t border-[#e1d3b5] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#241b14] hover:bg-[#34261c] text-amber-100 text-sm font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-amber-300" />
              <span>Grįžti į miestelį</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium text-[#5c4327] hover:text-[#221912] hover:bg-[#e7dac0] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Į viršų</span>
            </button>
          </footer>
        </article>
      </div>
    </div>
  );
};

const SectionHeading: React.FC<{
  icon: React.ReactNode;
  title: string;
  className?: string;
}> = ({ icon, title, className = 'mb-4' }) => (
  <div className={`flex items-center gap-2.5 ${className}`}>
    <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#efe4cc] border border-[#dbc79f] text-[#7c4a14] shrink-0">
      {icon}
    </span>
    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1d140c] tracking-tight">
      {title}
    </h2>
  </div>
);

const Divider: React.FC = () => (
  <hr className="border-0 border-t border-[#e3d6bc]" />
);
