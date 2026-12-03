import React, { useCallback, useEffect, useRef, useState } from 'react';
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
import { CharacterProfileModal } from './components/CharacterProfileModal';
import { CharacterProfileProvider } from './context/CharacterProfileContext';
import { AppRoute, buildHash, parseHash, routesEqual } from './utils/routing';

export interface SubPathNavigateOptions {
  replace?: boolean;
}

export const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(() => parseHash(window.location.hash));
  const routeRef = useRef<AppRoute>(route);
  routeRef.current = route;

  const [currencyModalOpen, setCurrencyModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [readerOpen, setReaderOpen] = useState(false);
  const isAnyGlobalMenuOpen = currencyModalOpen || profileModalOpen;

  const currentPlace = route.place;

  const commitRoute = useCallback(
    (next: AppRoute, options?: SubPathNavigateOptions) => {
      const targetHash = buildHash(next.place, next.segments);
      const targetUrl =
        targetHash || `${window.location.pathname}${window.location.search}`;
      const currentHash = window.location.hash;

      if (routesEqual(next, routeRef.current)) {
        if (currentHash !== targetHash) {
          window.history.replaceState(next, '', targetUrl);
        }
        return;
      }

      if (options?.replace) {
        window.history.replaceState(next, '', targetUrl);
      } else {
        window.history.pushState(next, '', targetUrl);
      }
      routeRef.current = next;
      setRoute(next);
    },
    []
  );

  // Support browser Back/Forward buttons and manual hash edits
  useEffect(() => {
    const syncFromLocation = () => {
      const parsed = parseHash(window.location.hash);
      if (!routesEqual(parsed, routeRef.current)) {
        routeRef.current = parsed;
        setRoute(parsed);
      }
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);

    // Initialize & canonicalize root history state (e.g. legacy #archive -> #archyvas)
    const initialRoute = parseHash(window.location.hash);
    const canonicalHash = buildHash(initialRoute.place, initialRoute.segments);
    const canonicalUrl =
      canonicalHash || `${window.location.pathname}${window.location.search}`;
    window.history.replaceState(initialRoute, '', canonicalUrl);

    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const navigateToPlace = useCallback(
    (place: PlaceId, segments: string[] = []) => {
      commitRoute({ place, segments });
    },
    [commitRoute]
  );

  const navigateSubPath = useCallback(
    (segments: string[], options?: SubPathNavigateOptions) => {
      commitRoute({ place: routeRef.current.place, segments }, options);
    },
    [commitRoute]
  );

  const handleExitToTown = useCallback(() => {
    if (routeRef.current.place === 'town' && routeRef.current.segments.length === 0) {
      return;
    }
    commitRoute({ place: 'town', segments: [] });
  }, [commitRoute]);

  return (
    <CharacterProfileProvider>
      <main className="relative w-screen h-dvh-safe overflow-hidden bg-stone-950">
        {/* Global "?" LDK XV c. Currency Help Button & Modal */}
        <CurrencyHelpModal
          onOpenChange={setCurrencyModalOpen}
          hidden={
            readerOpen ||
            currentPlace === 'character_creation' ||
            currentPlace === 'alka'
          }
          routeKey={currentPlace}
        />

        {/* Global Character Level & Class Switcher Button & Modal */}
        <CharacterProfileModal
          onOpenChange={setProfileModalOpen}
          hidden={
            readerOpen ||
            currentPlace === 'character_creation' ||
            currentPlace === 'alka'
          }
          routeKey={currentPlace}
        />

        {/* Scene Router */}
        {currentPlace === 'town' && <TownView onSelectPlace={navigateToPlace} />}
        {currentPlace === 'tavern' && (
          <TavernView
            onExit={handleExitToTown}
            isGlobalMenuOpen={isAnyGlobalMenuOpen}
            subPath={route.segments}
            onNavigateSubPath={navigateSubPath}
          />
        )}
        {currentPlace === 'archive' && (
          <ArchiveView
            onExit={handleExitToTown}
            isGlobalMenuOpen={isAnyGlobalMenuOpen}
            onReaderOpenChange={setReaderOpen}
            subPath={route.segments}
            onNavigateSubPath={navigateSubPath}
          />
        )}
        {currentPlace === 'archery' && (
          <ArcheryView
            onExit={handleExitToTown}
            isGlobalMenuOpen={isAnyGlobalMenuOpen}
            subPath={route.segments}
            onNavigateSubPath={navigateSubPath}
          />
        )}
        {currentPlace === 'character_creation' && (
          <CharacterCreationView
            onExit={handleExitToTown}
            subPath={route.segments}
            onNavigateSubPath={navigateSubPath}
          />
        )}
        {currentPlace === 'alka' && <AlkaView onExit={handleExitToTown} />}
        {currentPlace === 'stable' && (
          <StableView
            onExit={handleExitToTown}
            isGlobalMenuOpen={isAnyGlobalMenuOpen}
            subPath={route.segments}
            onNavigateSubPath={navigateSubPath}
          />
        )}
        {currentPlace === 'general_shop' && (
          <GeneralShopView
            onExit={handleExitToTown}
            isGlobalMenuOpen={isAnyGlobalMenuOpen}
            subPath={route.segments}
            onNavigateSubPath={navigateSubPath}
          />
        )}
        {currentPlace === 'tailor' && (
          <TailorView
            onExit={handleExitToTown}
            isGlobalMenuOpen={isAnyGlobalMenuOpen}
            subPath={route.segments}
            onNavigateSubPath={navigateSubPath}
          />
        )}
        {currentPlace === 'magic_shop' && (
          <MagicShopView
            onExit={handleExitToTown}
            isGlobalMenuOpen={isAnyGlobalMenuOpen}
            subPath={route.segments}
            onNavigateSubPath={navigateSubPath}
          />
        )}
        {currentPlace === 'smithy' && (
          <SmithyView
            onExit={handleExitToTown}
            isGlobalMenuOpen={isAnyGlobalMenuOpen}
            subPath={route.segments}
            onNavigateSubPath={navigateSubPath}
          />
        )}
      </main>
    </CharacterProfileProvider>
  );
};

export default App;
