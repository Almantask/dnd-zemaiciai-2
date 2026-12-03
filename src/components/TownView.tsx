import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Compass, Lock, MapPin, MoveHorizontal, Sparkles } from 'lucide-react';
import { PlaceId, TownBuilding } from '../types';
import { TOWN_BUILDINGS } from '../data/townBuildings';
import { AmbientEffects } from './AmbientEffects';
import { PanoramicScene } from './PanoramicScene';
import { ShieldDialogFrame, ShieldOption } from './DialoguePrototypes';
import { buildHash, isModifiedClick } from '../utils/routing';

const TOWN_WIZARD = {
  name: 'Burtininkas',
  badgeLabel: 'Burtininkas · Veikėjo kūrimas',
  subtitle: 'Veikėjo kūrimo gairės (D&D 5e · Žemaitija 1398)',
  locationNote: 'Aikštėje prie krautuvės',
  description:
    'Atveria pilną veikėjo kūrimo puslapį: taisyklės, 7 būtini dalykai, rasės, klasės, kilmės, kalbos ir anketa.',
  hotspot: {
    x: 56.0,
    y: 68.5,
    width: 5.5,
    height: 17.2,
  },
  labelPos: {
    x: 58.8,
    y: 87.5,
  },
};

interface TownViewProps {
  onSelectPlace: (place: PlaceId) => void;
}

export const TownView: React.FC<TownViewProps> = ({ onSelectPlace }) => {
  const [hoveredBuilding, setHoveredBuilding] = useState<TownBuilding | null>(null);
  const [wizardHovered, setWizardHovered] = useState(false);
  const [closedModalBuilding, setClosedModalBuilding] = useState<TownBuilding | null>(null);
  const [walkingTo, setWalkingTo] = useState<TownBuilding | null>(null);
  const [showAllLabels, setShowAllLabels] = useState(true);
  const [mobilePlacesOpen, setMobilePlacesOpen] = useState(false);

  const openBuildings = TOWN_BUILDINGS.filter((b) => b.isOpen);

  const handleWizardClick = () => {
    if (walkingTo) return;
    setMobilePlacesOpen(false);
    onSelectPlace('character_creation');
  };

  const handleBuildingClick = (building: TownBuilding) => {
    if (walkingTo) return; // Prevent double navigation during 1s footstep animation
    setMobilePlacesOpen(false);

    if (!building.isOpen) {
      setClosedModalBuilding(building);
      return;
    }

    // Preload the next page background image while the 1s footsteps animation plays
    if (building.preloadImage) {
      const img = new Image();
      img.src = building.preloadImage;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onSelectPlace(building.id);
      return;
    }

    setWalkingTo(building);

    window.setTimeout(() => {
      onSelectPlace(building.id);
      setWalkingTo(null);
    }, 1000);
  };

  return (
    <PanoramicScene
      imageSrc={`${import.meta.env.BASE_URL}images/town.jpg`}
      imageAlt="Žemaitijos miestelis"
      loadingTitle="Žemaitijos miestelis"
      loadingSubtitle="Sklaidosi rytinis rūkas…"
      aspectRatio={2752 / 1536}
      initialScrollRatio={0.48}
      vignetteBackground="radial-gradient(circle at center, transparent 60%, rgba(12, 10, 9, 0.65) 100%)"
      ambientLayer={<AmbientEffects scene="town" />}
      renderHotspots={() => (
        <>
          {TOWN_BUILDINGS.map((building) => {
            const isHovered = hoveredBuilding?.id === building.id;
            const isWalkingTarget = walkingTo?.id === building.id;

            const buildingHref = building.isOpen ? buildHash(building.id) : undefined;
            const handleBuildingAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
              if (buildingHref && isModifiedClick(e)) return;
              e.preventDefault();
              handleBuildingClick(building);
            };

            return (
              <React.Fragment key={building.id}>
                {/* Clickable Polygon/Box over Building */}
                <a
                  href={buildingHref}
                  draggable={false}
                  onClick={handleBuildingAnchorClick}
                  onMouseEnter={() => setHoveredBuilding(building)}
                  onMouseLeave={() => setHoveredBuilding(null)}
                  aria-label={building.name}
                  style={{
                    left: `${building.hotspot.x}%`,
                    top: `${building.hotspot.y}%`,
                    width: `${building.hotspot.width}%`,
                    height: `${building.hotspot.height}%`,
                  }}
                  className={`block no-underline absolute z-20 rounded-2xl transition-all duration-300 cursor-pointer ${
                    building.isOpen
                      ? isHovered || isWalkingTarget
                        ? 'bg-amber-400/15 ring-2 ring-amber-300/80 shadow-[0_0_35px_rgba(251,191,36,0.45)]'
                        : 'hover:bg-amber-400/10'
                      : isHovered
                      ? 'bg-stone-900/25 ring-1 ring-stone-400/60'
                      : ''
                  }`}
                />

                {/* Floating Pin / Nameplate */}
                {(showAllLabels || isHovered || isWalkingTarget) && (
                  <a
                    href={buildingHref}
                    draggable={false}
                    onClick={handleBuildingAnchorClick}
                    onMouseEnter={() => setHoveredBuilding(building)}
                    onMouseLeave={() => setHoveredBuilding(null)}
                    style={{
                      left: `${building.labelPos.x}%`,
                      top: `${building.labelPos.y}%`,
                    }}
                    className="block no-underline absolute z-[25] -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  >
                    <div
                      className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border backdrop-blur-md transition-all duration-200 shadow-lg ${
                        building.isOpen
                          ? isHovered || isWalkingTarget
                            ? 'bg-amber-900/95 border-amber-300 text-amber-50 scale-110 shadow-[0_0_20px_rgba(251,191,36,0.6)]'
                            : 'bg-stone-950/85 border-amber-500/70 text-amber-200 hover:scale-105'
                          : isHovered
                          ? 'bg-stone-900/95 border-stone-400 text-stone-200 scale-105'
                          : 'bg-stone-950/75 border-stone-600/60 text-stone-400'
                      }`}
                    >
                      {building.isOpen ? (
                        <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 animate-pulse" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      )}
                      <span className="font-display text-xs md:text-sm font-bold whitespace-nowrap">
                        {building.name}
                      </span>
                    </div>
                  </a>
                )}
              </React.Fragment>
            );
          })}

          {/* Town Wizard NPC Hotspot & Floating Label (Character Creation Guide) */}
          <a
            href={buildHash('character_creation')}
            draggable={false}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              handleWizardClick();
            }}
            onMouseEnter={() => {
              setHoveredBuilding(null);
              setWizardHovered(true);
            }}
            onMouseLeave={() => setWizardHovered(false)}
            aria-label={TOWN_WIZARD.badgeLabel}
            style={{
              left: `${TOWN_WIZARD.hotspot.x}%`,
              top: `${TOWN_WIZARD.hotspot.y}%`,
              width: `${TOWN_WIZARD.hotspot.width}%`,
              height: `${TOWN_WIZARD.hotspot.height}%`,
            }}
            className={`block no-underline absolute z-30 rounded-2xl transition-all duration-300 cursor-pointer ${
              wizardHovered
                ? 'bg-violet-400/15 ring-2 ring-amber-300/90 shadow-[0_0_32px_rgba(192,132,252,0.55)]'
                : 'hover:bg-violet-400/10'
            }`}
          />

          {(showAllLabels || wizardHovered) && (
            <a
              href={buildHash('character_creation')}
              draggable={false}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                handleWizardClick();
              }}
              onMouseEnter={() => {
                setHoveredBuilding(null);
                setWizardHovered(true);
              }}
              onMouseLeave={() => setWizardHovered(false)}
              aria-label={TOWN_WIZARD.badgeLabel}
              style={{
                left: `${TOWN_WIZARD.labelPos.x}%`,
                top: `${TOWN_WIZARD.labelPos.y}%`,
              }}
              className="block no-underline absolute z-30 -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            >
              <div
                className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border backdrop-blur-md transition-all duration-200 shadow-lg ${
                  wizardHovered
                    ? 'bg-violet-950/95 border-amber-300 text-amber-50 scale-110 shadow-[0_0_22px_rgba(192,132,252,0.65)]'
                    : 'bg-stone-950/90 border-violet-400/80 text-amber-100 hover:scale-105 shadow-[0_4px_18px_rgba(139,92,246,0.35)]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-violet-300 shrink-0 animate-pulse" />
                <span className="font-display text-xs md:text-sm font-bold whitespace-nowrap">
                  {TOWN_WIZARD.badgeLabel}
                </span>
              </div>
            </a>
          )}

          {/* 1-Second Footsteps Animation Overlay */}
          {walkingTo && (
            <div className="pointer-events-none absolute inset-0 z-30">
              {walkingTo.footsteps.map((step, idx) => {
                const delayMs = idx * (750 / Math.max(1, walkingTo.footsteps.length));
                return (
                  <div
                    key={idx}
                    style={{
                      left: `${step.x}%`,
                      top: `${step.y}%`,
                      animation: `footstepFade 950ms ease-out ${delayMs}ms forwards`,
                      opacity: 0,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <div
                      style={{
                        transform: `rotate(${step.angle}deg)`,
                      }}
                      className="flex flex-col items-center"
                    >
                      <svg
                        width="22"
                        height="32"
                        viewBox="0 0 24 34"
                        className="drop-shadow-[0_0_8px_rgba(251,191,36,0.95)]"
                      >
                        <ellipse
                          cx={step.isLeft ? '10' : '14'}
                          cy="11"
                          rx="6"
                          ry="9"
                          fill="#fde68a"
                          stroke="#78350f"
                          strokeWidth="2"
                        />
                        <ellipse
                          cx={step.isLeft ? '10' : '14'}
                          cy="26"
                          rx="4.5"
                          ry="5"
                          fill="#fbbf24"
                          stroke="#78350f"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    >
      {/* Top-left Title Banner & Label Toggle (respects top-right ? button on mobile) */}
      <div className="absolute top-3 left-3 right-16 sm:top-4 sm:left-4 sm:right-auto z-30 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 pointer-events-none">
        <div className="pointer-events-auto px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-stone-950/85 border border-amber-700/60 backdrop-blur-md shadow-[0_6px_25px_rgba(0,0,0,0.7)] max-w-full">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <h1 className="font-display text-sm sm:text-base md:text-lg font-bold text-amber-200 tracking-wide leading-tight truncate">
                Žemaitijos Pasienio Miestelis
              </h1>
              <p className="text-[11px] sm:text-xs text-amber-400/80 leading-snug">
                <span className="hidden sm:inline">
                  Paspauskite ant pastato arba burtininko miestelyje
                </span>
                <span className="sm:hidden inline-flex items-center gap-1">
                  <MoveHorizontal className="w-3 h-3 shrink-0" />
                  Slinkite žemėlapį arba pasirinkite apačioje
                </span>
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowAllLabels((prev) => !prev)}
          className="pointer-events-auto px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-stone-900/85 hover:bg-stone-800 border border-amber-700/50 text-amber-200 text-[11px] sm:text-xs font-display tracking-wider uppercase transition-all shadow-md"
        >
          {showAllLabels ? 'Slėpti pavadinimus' : 'Rodyti pavadinimus'}
        </button>
      </div>

      {/* Desktop Hover Information Card at Bottom Left */}
      {wizardHovered && !walkingTo && (
        <div className="hidden md:block pointer-events-none absolute bottom-5 left-5 z-30 max-w-md p-4 rounded-xl bg-stone-950/92 border border-violet-400/60 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.85)] transition-all">
          <div className="flex items-center justify-between gap-3 mb-1">
            <h3 className="font-display text-base md:text-lg font-bold text-amber-200">
              {TOWN_WIZARD.name}
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold border bg-violet-950/85 border-violet-400/60 text-violet-200">
              Gairės
            </span>
          </div>
          <p className="text-xs text-amber-400/90 font-semibold mb-1.5">
            {TOWN_WIZARD.subtitle} • Vieta: {TOWN_WIZARD.locationNote}
          </p>
          <p className="text-sm text-amber-100/90 leading-snug">
            {TOWN_WIZARD.description}
          </p>
        </div>
      )}

      {hoveredBuilding && !wizardHovered && !walkingTo && (
        <div className="hidden md:block pointer-events-none absolute bottom-5 left-5 z-30 max-w-md p-4 rounded-xl bg-stone-950/90 border border-amber-700/60 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.85)] transition-all">
          <div className="flex items-center justify-between gap-3 mb-1">
            <h3 className="font-display text-base md:text-lg font-bold text-amber-200">
              {hoveredBuilding.name}
            </h3>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                hoveredBuilding.isOpen
                  ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-300'
                  : 'bg-stone-800 border-stone-600 text-stone-300'
              }`}
            >
              {hoveredBuilding.isOpen ? 'Atidaryta' : 'Uždaryta'}
            </span>
          </div>
          <p className="text-xs text-amber-400/90 font-semibold mb-1.5">
            {hoveredBuilding.isOpen
              ? `${hoveredBuilding.subtitle} • Vieta: ${hoveredBuilding.locationNote}`
              : hoveredBuilding.subtitle}
          </p>
          <p className="text-sm text-amber-100/90 leading-snug">
            {hoveredBuilding.description}
          </p>
        </div>
      )}

      {/* Mobile Collapsible Quick-Access Dock (Compact 1-row bar + expandable places drawer) */}
      {!walkingTo && !closedModalBuilding && (
        <>
          {mobilePlacesOpen && (
            <div
              className="md:hidden fixed inset-0 z-30 bg-black/50 backdrop-blur-[2px]"
              onClick={() => setMobilePlacesOpen(false)}
              aria-hidden="true"
            />
          )}

          <nav
            aria-label="Greitas perėjimas"
            className="md:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-stone-950/92 border border-amber-700/65 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.88)] overflow-hidden"
          >
            {mobilePlacesOpen && (
              <div className="p-2 pb-1.5 border-b border-amber-800/45 max-h-[52dvh] overflow-y-auto">
                <div className="px-1.5 pb-1.5 flex items-center justify-between text-[10px] font-display uppercase tracking-wider text-amber-400/90 font-bold">
                  <span>Miestelio vietos ({openBuildings.length})</span>
                  <span className="text-stone-400 normal-case font-serif italic text-[11px]">
                    Pasirinkite pastatą
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {openBuildings.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => handleBuildingClick(b)}
                      className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-amber-950/55 active:bg-amber-800/80 border border-amber-500/45 text-amber-100 text-left transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="font-display text-[11px] font-bold leading-tight line-clamp-2">
                        {b.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-1.5 p-1.5">
              <button
                type="button"
                onClick={() => setMobilePlacesOpen((prev) => !prev)}
                aria-expanded={mobilePlacesOpen}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-amber-950/75 active:bg-amber-800/80 border border-amber-500/55 text-amber-100 font-display text-xs font-bold whitespace-nowrap transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Vietos ({openBuildings.length})</span>
                {mobilePlacesOpen ? (
                  <ChevronDown className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                ) : (
                  <ChevronUp className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                )}
              </button>
              <button
                type="button"
                onClick={handleWizardClick}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-violet-950/80 active:bg-violet-800/80 border border-violet-400/60 text-amber-100 font-display text-xs font-bold whitespace-nowrap transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-violet-300 shrink-0" />
                <span className="truncate">Veikėjo kūrimas</span>
              </button>
            </div>
          </nav>
        </>
      )}

      {walkingTo && (
        <div className="pointer-events-none absolute bottom-6 sm:bottom-8 left-1/2 z-30 -translate-x-1/2 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-stone-950/90 border-2 border-amber-400/80 text-amber-200 font-display text-xs sm:text-sm md:text-base font-bold tracking-wider whitespace-nowrap shadow-[0_0_25px_rgba(251,191,36,0.5)]">
          Žengiama į: {walkingTo.name}...
        </div>
      )}

      {/* Closed Establishment Modal ("OK" Modal in Prototype I Shield Design) */}
      {closedModalBuilding && (
        <ShieldDialogFrame
          titlePlaque={closedModalBuilding.name}
          subtitlePlaque="Uždaryta"
          onClose={() => setClosedModalBuilding(null)}
          position="center"
          maxWidthClass="max-w-xl"
        >
          <div className="space-y-4">
            <p className="text-amber-100/95 text-base sm:text-lg italic leading-relaxed">
              „Durys šiuo metu užrakintos. Ši vieta bus atidaryta{' '}
              <strong className="text-[#fef08a]">
                {closedModalBuilding.iteration}-ojoje iteracijoje
              </strong>
              .“
            </p>

            <div className="p-3.5 rounded bg-black/40 border border-stone-700/80 text-sm text-stone-300 space-y-1">
              <div>
                <span className="text-amber-400 font-display font-bold uppercase text-xs mr-1.5">
                  Apibūdinimas:
                </span>
                {closedModalBuilding.description}
              </div>
            </div>

            <div className="pt-2 border-t border-stone-700/80">
              <ShieldOption
                label="OK (Supratau)"
                active
                onClick={() => setClosedModalBuilding(null)}
              />
            </div>
          </div>
        </ShieldDialogFrame>
      )}
    </PanoramicScene>
  );
};
