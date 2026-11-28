import { useEffect, useRef, useState } from 'react';
import { GameHUD } from './components/GameHUD';
import { UE5StudioPanels } from './components/UE5StudioPanels';
import { NuevaLimaEngine } from './game/engine';
import type { HUDState, WeaponId, WeatherMode } from './game/types';

type ActiveView = 'prototype' | 'architecture' | 'cpp' | 'design';

const INITIAL_HUD: HUDState = {
  started: false,
  gameOver: false,
  weather: 'panza_de_burro',
  health: 100,
  maxHealth: 100,
  armor: 50,
  maxArmor: 100,
  stamina: 100,
  nitro: 100,
  money: 450,
  bankMoney: 1200,
  wanted: 0,
  wantedTierLabel: 'Sin Búsqueda',
  wantedCooldownProgress: 0,
  hasPoliceLineOfSight: false,
  inCover: false,
  isSwimming: false,
  freeCamera: false,
  score: 0,
  kills: 0,
  missionsCompleted: 0,
  inVehicle: false,
  vehicleName: '',
  vehicleSpeedKmh: 0,
  vehicleHp: 100,
  isDrifting: false,
  currentWeaponId: 'pistol',
  weapons: [],
  isReloading: false,
  reloadProgress: 0,
  isAiming: false,
  aimTargetEnemy: false,
  aimTargetLabel: null,
  shoulderSide: 'right',
  softLockEnabled: true,
  weaponHudVisible: false,
  weaponWheelOpen: false,
  supplyMenuOpen: false,
  pauseMenuOpen: false,
  cinematicActive: false,
  cinematicCaption: '',
  timeOfDayHours: 15.5,
  autoTimeCycle: true,
  radioStation: 'off',
  surfaceLabel: 'Asfalto Seco',
  waypoint: null,
  timeDilation: 1,
  insideInteriorName: null,
  crosshairSpread: 0,
  hitMarkerAlpha: 0,
  interactionPrompt: null,
  bannerMessage: null,
  notifications: [],
  mission: null,
  missionDistance: 0,
  muted: false,
  playerX: 65,
  playerZ: 48,
  playerYaw: Math.PI,
  camYaw: Math.PI,
  blips: [],
  districtName: 'Parque Kennedy · Miraflores',
  trafficPhase: 'Hora Punta · Congestión Media',
  factionControl: 'Serenazgo Miraflores · Vigilancia',
};

export default function App() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<NuevaLimaEngine | null>(null);
  const [hud, setHud] = useState<HUDState>(INITIAL_HUD);
  const [activeView, setActiveView] = useState<ActiveView>('prototype');

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const engine = new NuevaLimaEngine(el, setHud);
    engineRef.current = engine;
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (activeView !== 'prototype' || hud.gameOver) {
      if (document.pointerLockElement) {
        document.exitPointerLock?.();
      }
    }
  }, [activeView, hud.gameOver]);

  const handleStart = () => {
    setActiveView('prototype');
    engineRef.current?.start();
  };

  const handleRestart = () => {
    setActiveView('prototype');
    engineRef.current?.restart();
  };

  const handleSelectWeapon = (id: WeaponId) => {
    engineRef.current?.selectWeapon(id);
  };

  const handleWeatherChange = (mode: WeatherMode) => {
    engineRef.current?.setWeather(mode);
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#0b0e14]">
      {/* Persistent Three.js WebGL Viewport */}
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="absolute inset-x-0 top-0 z-30 flex h-12 items-center justify-between gap-8 border-b border-white/10 bg-[#0b0e14]/92 px-5">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => setActiveView('prototype')}
          className="font-display text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          Nueva Lima: Costa Verde City
        </button>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav className="flex items-center gap-6 text-xs font-medium text-slate-300">
          {(
            [
              ['prototype', 'Prototipo 3D'],
              ['architecture', 'Arquitectura UE5'],
              ['cpp', 'Código C++'],
              ['design', 'Diseño y Sistemas'],
            ] as Array<[ActiveView, string]>
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveView(key)}
              className={`border-b-2 py-3 transition-colors whitespace-nowrap shrink-0 ${
                activeView === key
                  ? 'border-amber-400 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-100'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          {activeView !== 'prototype' ? (
            <button
              type="button"
              onClick={() => setActiveView('prototype')}
              className="rounded-md bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0"
            >
              Volver al 3D
            </button>
          ) : !hud.started ? (
            <button
              type="button"
              onClick={handleStart}
              className="rounded-md bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0"
            >
              Iniciar Prototipo
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRestart}
              className="rounded-md border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
            >
              Reiniciar
            </button>
          )}
        </div>
      </header>

      {/* 3D Playable Prototype HUD OR UE5 Engineering Panels */}
      {activeView === 'prototype' ? (
        <GameHUD
          hud={hud}
          onStart={handleStart}
          onRestart={handleRestart}
          onSkipCinematic={() => engineRef.current?.skipCinematic()}
          onSelectWeapon={handleSelectWeapon}
          onSetWeaponWheelOpen={(open) => engineRef.current?.setWeaponWheelOpen(open)}
          onSetSupplyMenuOpen={(open) => engineRef.current?.setSupplyMenuOpen(open)}
          onSetPauseMenuOpen={(open) => engineRef.current?.setPauseMenuOpen(open)}
          onSetWaypoint={(wp) => engineRef.current?.setWaypoint(wp)}
          onSetTimeOfDay={(h) => engineRef.current?.setTimeOfDay(h)}
          onSetAutoTimeCycle={(a) => engineRef.current?.setAutoTimeCycle(a)}
          onSetRadioStation={(s) => engineRef.current?.setRadioStation(s)}
          onBuySupplyItem={(itemId) => engineRef.current?.buySupplyItem(itemId)}
          onToggleShoulderSide={() => engineRef.current?.toggleShoulderSide()}
          onToggleSoftLock={() => engineRef.current?.toggleSoftLock()}
          onWeatherChange={handleWeatherChange}
          onToggleMute={() => engineRef.current?.toggleMute()}
          onToggleFreeCamera={() => engineRef.current?.toggleFreeCamera()}
          onResetCamera={() => engineRef.current?.resetCamera()}
          onDepositBank={() => engineRef.current?.depositBank()}
          onBribePolice={() => engineRef.current?.bribePolice()}
        />
      ) : (
        <UE5StudioPanels activeTab={activeView} />
      )}
    </div>
  );
}
