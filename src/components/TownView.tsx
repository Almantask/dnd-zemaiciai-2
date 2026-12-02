import React, { useState } from 'react';
import { Lock, MapPin, Compass, Sparkles } from 'lucide-react';
import { PlaceId, TownBuilding } from '../types';
import { TOWN_BUILDINGS } from '../data/townBuildings';
import { AmbientEffects, useCoverBox } from './AmbientEffects';
import { ShieldDialogFrame, ShieldOption } from './DialoguePrototypes';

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
  const { ref: sceneRef, box } = useCoverBox();
  const coverReady = box.width > 0;

  const handleWizardClick = () => {
    if (walkingTo) return;
    onSelectPlace('character_creation');
  };

  const handleBuildingClick = (building: TownBuilding) => {
    if (walkingTo) return; // Prevent double navigation during 1s footstep animation

    if (!building.isOpen) {
      setClosedModalBuilding(building);
      return;
    }

    // Preload the next page background image while the 1s footsteps animation plays
    if (building.preloadImage) {
      const img = new Image();
      img.src = building.preloadImage;
    }

    setWalkingTo(building);

    window.setTimeout(() => {
      onSelectPlace(building.id);
      setWalkingTo(null);
    }, 1000);
  };

  return (
    <div className="relative w-screen h-screen bg-stone-950 overflow-hidden flex items-center justify-center select-none">
      {/* Main Interactive Scene Wrapper */}
      <div ref={sceneRef} className="relative w-full h-full">
        <img
          src={`${import.meta.env.BASE_URL}images/town.jpg`}
          alt="Žemaitijos miestelis"
          className="w-full h-full object-cover object-center"
          draggable={false}
        />

        {/* Subtle dark vignette around edges */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, transparent 60%, rgba(12, 10, 9, 0.65) 100%)',
          }}
        />

        {/* Atmospheric animations (smoke, forge fire, lanterns, birds) */}
        <AmbientEffects scene="town" />

        {/* Top-left Title Banner & Label Toggle */}
        <div className="absolute top-4 left-4 z-30 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="px-4 py-2.5 rounded-xl bg-stone-950/85 border border-amber-700/60 backdrop-blur-md shadow-[0_6px_25px_rgba(0,0,0,0.7)]">
            <div className="flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <h1 className="font-display text-base md:text-lg font-bold text-amber-200 tracking-wide leading-tight">
                  Žemaitijos Pasienio Miestelis
                </h1>
                <p className="text-xs text-amber-400/80">
                  Paspauskite ant pastato arba burtininko miestelyje
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowAllLabels((prev) => !prev)}
            className="px-3.5 py-2 rounded-lg bg-stone-900/85 hover:bg-stone-800 border border-amber-700/50 text-amber-200 text-xs font-display tracking-wider uppercase transition-all shadow-md"
          >
            {showAllLabels ? 'Slėpti vietų pavadinimus' : 'Rodyti vietų pavadinimus'}
          </button>
        </div>

        {/* Hotspots sit on the illustration itself, including the parts object-cover crops */}
        {coverReady && (
        <div
          className="absolute z-20"
          style={{
            left: box.left,
            top: box.top,
            width: box.width,
            height: box.height,
          }}
        >
        {TOWN_BUILDINGS.map((building) => {
          const isHovered = hoveredBuilding?.id === building.id;
          const isWalkingTarget = walkingTo?.id === building.id;

          return (
            <React.Fragment key={building.id}>
              {/* Clickable Polygon/Box over Building */}
              <div
                onClick={() => handleBuildingClick(building)}
                onMouseEnter={() => setHoveredBuilding(building)}
                onMouseLeave={() => setHoveredBuilding(null)}
                role="button"
                tabIndex={0}
                aria-label={building.name}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleBuildingClick(building);
                }}
                style={{
                  left: `${building.hotspot.x}%`,
                  top: `${building.hotspot.y}%`,
                  width: `${building.hotspot.width}%`,
                  height: `${building.hotspot.height}%`,
                }}
                className={`absolute z-20 rounded-2xl transition-all duration-300 cursor-pointer ${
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
                <div
                  onClick={() => handleBuildingClick(building)}
                  onMouseEnter={() => setHoveredBuilding(building)}
                  onMouseLeave={() => setHoveredBuilding(null)}
                  style={{
                    left: `${building.labelPos.x}%`,
                    top: `${building.labelPos.y}%`,
                  }}
                  className="absolute z-25 -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                >
                  <div
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md transition-all duration-200 shadow-lg ${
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
                </div>
              )}
            </React.Fragment>
          );
        })}

        {/* Town Wizard NPC Hotspot & Floating Label (Character Creation Guide) */}
        <div
          onClick={handleWizardClick}
          onMouseEnter={() => {
            setHoveredBuilding(null);
            setWizardHovered(true);
          }}
          onMouseLeave={() => setWizardHovered(false)}
          role="button"
          tabIndex={0}
          aria-label={TOWN_WIZARD.badgeLabel}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleWizardClick();
          }}
          style={{
            left: `${TOWN_WIZARD.hotspot.x}%`,
            top: `${TOWN_WIZARD.hotspot.y}%`,
            width: `${TOWN_WIZARD.hotspot.width}%`,
            height: `${TOWN_WIZARD.hotspot.height}%`,
          }}
          className={`absolute z-30 rounded-2xl transition-all duration-300 cursor-pointer ${
            wizardHovered
              ? 'bg-violet-400/15 ring-2 ring-amber-300/90 shadow-[0_0_32px_rgba(192,132,252,0.55)]'
              : 'hover:bg-violet-400/10'
          }`}
        />

        {(showAllLabels || wizardHovered) && (
          <div
            onClick={handleWizardClick}
            onMouseEnter={() => {
              setHoveredBuilding(null);
              setWizardHovered(true);
            }}
            onMouseLeave={() => setWizardHovered(false)}
            role="button"
            tabIndex={0}
            aria-label={TOWN_WIZARD.badgeLabel}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleWizardClick();
            }}
            style={{
              left: `${TOWN_WIZARD.labelPos.x}%`,
              top: `${TOWN_WIZARD.labelPos.y}%`,
            }}
            className="absolute z-30 -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
          >
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md transition-all duration-200 shadow-lg ${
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
          </div>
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
                    {/* Boot sole & heel SVG */}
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
        </div>
        )}

        {/* Hover Information Card at Bottom Left */}
        {wizardHovered && !walkingTo && (
          <div className="pointer-events-none absolute bottom-5 left-5 z-30 max-w-md p-4 rounded-xl bg-stone-950/92 border border-violet-400/60 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.85)] transition-all">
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
          <div className="pointer-events-none absolute bottom-5 left-5 z-30 max-w-md p-4 rounded-xl bg-stone-950/90 border border-amber-700/60 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.85)] transition-all">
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
              {hoveredBuilding.subtitle} • Vieta: {hoveredBuilding.locationNote}
            </p>
            <p className="text-sm text-amber-100/90 leading-snug">
              {hoveredBuilding.description}
            </p>
          </div>
        )}

        {walkingTo && (
          <div className="pointer-events-none absolute bottom-8 left-1/2 z-30 -translate-x-1/2 px-6 py-2.5 rounded-full bg-stone-950/90 border-2 border-amber-400/80 text-amber-200 font-display text-sm md:text-base font-bold tracking-wider shadow-[0_0_25px_rgba(251,191,36,0.5)]">
            Žengiama į: {walkingTo.name}...
          </div>
        )}
      </div>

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
            <p className="text-amber-100/95 text-lg italic leading-relaxed">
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
              <div>
                <span className="text-amber-400 font-display font-bold uppercase text-xs mr-1.5">
                  Vieta miestelyje:
                </span>
                {closedModalBuilding.locationNote}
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
    </div>
  );
};
