import React, { useEffect, useState } from 'react';
import { PlaceId } from './types';
import { TownView } from './components/TownView';
import { TavernView } from './components/TavernView';
import { ArchiveView } from './components/ArchiveView';
import { CharacterCreationView } from './components/CharacterCreationView';
import { AlkaView } from './components/AlkaView';
import { StableView } from './components/StableView';
import { ArcheryView } from './components/ArcheryView';
import { GeneralShopView } from './components/GeneralShopView';
import { TailorView } from './components/TailorView';
import { MagicShopView } from './components/MagicShopView';
import { SmithyView } from './components/SmithyView';
import { CurrencyHelpModal } from './components/CurrencyHelpModal';

const OPEN_PLACES: PlaceId[] = [
  'town',
  'tavern',
  'archive',
  'archery',
  'character_creation',
  'alka',
  'stable',
  'general_shop',
  'tailor',
  'magic_shop',
  'smithy',
];

function getPlaceFromHash(): PlaceId {
  const hash = window.location.hash.replace(/^#/, '') as PlaceId;
  return OPEN_PLACES.includes(hash) ? hash : 'town';
}

export const App: React.FC = () => {
  const [currentPlace, setCurrentPlace] = useState<PlaceId>(() => getPlaceFromHash());
  const [currencyModalOpen, setCurrencyModalOpen] = useState(false);
  const [readerOpen, setReaderOpen] = useState(false);

  // Support browser Back button to exit an establishment back to the town
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const place = (event.state?.place as PlaceId) || getPlaceFromHash();
      setCurrentPlace(place);
    };

    window.addEventListener('popstate', handlePopState);
    // Initialize root history state
    const initialPlace = getPlaceFromHash();
    window.history.replaceState(
      { place: initialPlace },
      '',
      initialPlace === 'town' ? window.location.pathname : `#${initialPlace}`
    );

    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToPlace = (place: PlaceId) => {
    if (place === currentPlace) return;
    window.history.pushState({ place }, '', `#${place}`);
    setCurrentPlace(place);
  };

  const handleExitToTown = () => {
    if (currentPlace === 'town') return;
    window.history.pushState({ place: 'town' }, '', window.location.pathname);
    setCurrentPlace('town');
  };

  return (
    <main className="relative w-screen h-dvh-safe overflow-hidden bg-stone-950">
      {/* Global "?" LDK XV c. Currency Help Button & Modal */}
      <CurrencyHelpModal
        onOpenChange={setCurrencyModalOpen}
        hidden={readerOpen || currentPlace === 'character_creation' || currentPlace === 'alka'}
      />

      {/* Scene Router */}
      {currentPlace === 'town' && <TownView onSelectPlace={navigateToPlace} />}
      {currentPlace === 'tavern' && (
        <TavernView
          onExit={handleExitToTown}
          isGlobalMenuOpen={currencyModalOpen}
        />
      )}
      {currentPlace === 'archive' && (
        <ArchiveView
          onExit={handleExitToTown}
          isGlobalMenuOpen={currencyModalOpen}
          onReaderOpenChange={setReaderOpen}
        />
      )}
      {currentPlace === 'archery' && (
        <ArcheryView
          onExit={handleExitToTown}
          isGlobalMenuOpen={currencyModalOpen}
        />
      )}
      {currentPlace === 'character_creation' && (
        <CharacterCreationView onExit={handleExitToTown} />
      )}
      {currentPlace === 'alka' && <AlkaView onExit={handleExitToTown} />}
      {currentPlace === 'stable' && (
        <StableView
          onExit={handleExitToTown}
          isGlobalMenuOpen={currencyModalOpen}
        />
      )}
      {currentPlace === 'general_shop' && (
        <GeneralShopView
          onExit={handleExitToTown}
          isGlobalMenuOpen={currencyModalOpen}
        />
      )}
      {currentPlace === 'tailor' && (
        <TailorView
          onExit={handleExitToTown}
          isGlobalMenuOpen={currencyModalOpen}
        />
      )}
      {currentPlace === 'magic_shop' && (
        <MagicShopView
          onExit={handleExitToTown}
          isGlobalMenuOpen={currencyModalOpen}
        />
      )}
      {currentPlace === 'smithy' && (
        <SmithyView
          onExit={handleExitToTown}
          isGlobalMenuOpen={currencyModalOpen}
        />
      )}
    </main>
  );
};

export default App;
