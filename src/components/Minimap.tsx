import { useEffect, useRef } from 'react';
import type { MapWaypoint, MinimapBlip, MissionState } from '../game/types';
import { HILL_LINKS, HILL_LOOP, MOUNTAIN } from '../game/terrain';
import { ROADWORK_ZONES } from '../game/world';

interface MinimapProps {
  playerX: number;
  playerZ: number;
  playerYaw: number;
  camYaw: number;
  wanted: number;
  health: number;
  maxHealth: number;
  armor: number;
  maxArmor: number;
  stamina: number;
  nitro: number;
  inVehicle: boolean;
  mission: MissionState | null;
  waypoint: MapWaypoint | null;
  blips: MinimapBlip[];
}

const X_ROADS = [-335, -265, -130, 0, 130, 260, 390];
const Z_ROADS = [-855, -725, -595, -465, -325, -195, -65, 65, 195, 325];
const BRIDGES = [-130, 0, 130, 260];

function nearestValue(val: number, list: number[]): number {
  let best = list[0];
  let bestD = Math.abs(val - best);
  for (const item of list) {
    const d = Math.abs(val - item);
    if (d < bestD) {
      bestD = d;
      best = item;
    }
  }
  return best;
}

export function Minimap({
  playerX,
  playerZ,
  playerYaw,
  camYaw,
  wanted,
  health,
  maxHealth,
  armor,
  maxArmor,
  stamina,
  nitro,
  inVehicle,
  mission,
  waypoint,
  blips,
}: MinimapProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 228;
    const h = 148;
    const cx = w / 2;
    const cy = h / 2;
    const scale = 0.30;
    const flashPhase = Math.floor(performance.now() / 220) % 2 === 0;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#090e18';
    ctx.fillRect(0, 0, w, h);

    // Rotate radar space around player based on camera yaw (GTA-style rotating radar)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(camYaw);

    const toLocal = (wx: number, wz: number) => ({
      x: (wx - playerX) * scale,
      y: (wz - playerZ) * scale,
    });

    // Pacific Ocean west of x = -386
    const oceanX = toLocal(-386, playerZ).x;
    ctx.fillStyle = '#0c4a6e';
    ctx.fillRect(-400, -400, Math.max(0, oceanX + 400), 800);

    // Cerro hillside east of x = 405
    const cerroX = toLocal(405, playerZ).x;
    ctx.fillStyle = '#3f2e21';
    ctx.fillRect(cerroX, -400, 400, 800);

    // Río Rímac channel (z in [-402, -358])
    const rimacTop = toLocal(playerX, -402).y;
    const rimacBottom = toLocal(playerX, -358).y;
    ctx.fillStyle = '#075985';
    ctx.fillRect(oceanX, rimacTop, 800, rimacBottom - rimacTop);

    // Callao Port & Nuevo Terminal Jorge Chávez tarmac zone (northwest)
    const callaoLeft = toLocal(-350, -860);
    const callaoRight = toLocal(-140, -455);
    ctx.fillStyle = 'rgba(30, 58, 95, 0.55)';
    ctx.fillRect(
      callaoLeft.x,
      callaoLeft.y,
      callaoRight.x - callaoLeft.x,
      callaoRight.y - callaoLeft.y
    );

    // Lima street grid (including S.M.P. north of Río Rímac + bridges)
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.34)';
    ctx.lineWidth = 4.2;
    X_ROADS.forEach((rx) => {
      const lx = toLocal(rx, playerZ).x;
      ctx.beginPath();
      ctx.moveTo(lx, -350);
      ctx.lineTo(lx, 350);
      ctx.stroke();
    });
    Z_ROADS.forEach((rz) => {
      const ly = toLocal(playerX, rz).y;
      ctx.beginPath();
      ctx.moveTo(oceanX + 8, ly);
      ctx.lineTo(cerroX, ly);
      ctx.stroke();
    });

    // Nacimiento del río en la montaña
    ctx.strokeStyle = '#075985';
    ctx.lineWidth = 4;
    ctx.beginPath();
    const spring = toLocal(MOUNTAIN.x - 18, MOUNTAIN.z);
    const mouth = toLocal(402, MOUNTAIN.z);
    ctx.moveTo(spring.x, spring.y);
    ctx.lineTo(mouth.x, mouth.y);
    ctx.stroke();

    // Carreteras de los cerros
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.7)';
    ctx.lineWidth = 3;
    [[...HILL_LOOP, HILL_LOOP[0]], ...HILL_LINKS.map((l) => [...l.points, HILL_LOOP[l.loopIndex]])].forEach((line) => {
      ctx.beginPath();
      line.forEach(([x, z], i) => {
        const p = toLocal(x, z);
        if (i) ctx.lineTo(p.x, p.y);
        else ctx.moveTo(p.x, p.y);
      });
      ctx.stroke();
    });

    // Vía Expresa Segregated Metropolitano BRT Corridor (x = 0)
    const metroBrtX = toLocal(0, playerZ).x;
    ctx.strokeStyle = 'rgba(220, 38, 38, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(metroBrtX, -350);
    ctx.lineTo(metroBrtX, 350);
    ctx.stroke();

    // Metro de Lima Línea 1 Elevated Viaduct (x = 260)
    const metroL1X = toLocal(260, playerZ).x;
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(metroL1X, -350);
    ctx.lineTo(metroL1X, 350);
    ctx.stroke();
    ctx.restore();

    // Roadwork / Desvío por Obras markers
    for (const rw of ROADWORK_ZONES) {
      const rwp = toLocal(rw.x, rw.z);
      ctx.fillStyle = 'rgba(249, 115, 22, 0.78)';
      ctx.beginPath();
      ctx.arc(rwp.x, rwp.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Parque Kennedy & Parque Mayta Cápac green zones
    ctx.fillStyle = 'rgba(22, 163, 74, 0.48)';
    const pk = toLocal(65, 0);
    ctx.fillRect(pk.x - 10, pk.y - 10, 20, 20);
    const smp = toLocal(65, -530);
    ctx.fillRect(smp.x - 11, smp.y - 11, 22, 22);

    // GPS Route along Lima avenue grid (waypoint takes priority over mission)
    const gpsTarget = waypoint
      ? { x: waypoint.x, z: waypoint.z, color: '#22d3ee' }
      : mission
      ? { x: mission.targetX, z: mission.targetZ, color: '#facc15' }
      : null;

    if (gpsTarget) {
      const startRoadX = nearestValue(playerX, X_ROADS);
      const startRoadZ = nearestValue(playerZ, Z_ROADS);
      const endRoadX = nearestValue(gpsTarget.x, X_ROADS);
      const endRoadZ = nearestValue(gpsTarget.z, Z_ROADS);

      const points: Array<[number, number]> = [[playerX, playerZ]];
      const crossesRimac =
        (playerZ > -358 && gpsTarget.z < -402) ||
        (playerZ < -402 && gpsTarget.z > -358);

      if (crossesRimac) {
        const bridgeX = nearestValue((playerX + gpsTarget.x) * 0.5, BRIDGES);
        points.push([playerX, startRoadZ]);
        points.push([bridgeX, startRoadZ]);
        points.push([bridgeX, endRoadZ]);
        points.push([gpsTarget.x, endRoadZ]);
      } else {
        points.push([startRoadX, playerZ]);
        points.push([startRoadX, endRoadZ]);
        points.push([endRoadX, endRoadZ]);
      }
      points.push([gpsTarget.x, gpsTarget.z]);

      ctx.strokeStyle = gpsTarget.color;
      ctx.lineWidth = 2.6;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      points.forEach(([px, pz], idx) => {
        const pt = toLocal(px, pz);
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();
    }

    // Police Vision Cones (blue/red alternating cones during Wanted pursuit)
    if (wanted > 0) {
      for (const b of blips) {
        if (b.kind !== 'police') continue;
        const p = toLocal(b.x, b.z);
        const facing = b.yaw ?? 0;
        const coneLen = 24;
        const spread = 0.36;
        ctx.save();
        ctx.translate(p.x, p.y);
        // World +Z is down (+Y), +X is right (+X); yaw 0 faces +Z
        const dirAngle = Math.PI / 2 - facing;
        ctx.fillStyle = flashPhase
          ? 'rgba(56, 189, 248, 0.28)'
          : 'rgba(244, 63, 94, 0.28)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, coneLen, dirAngle - spread, dirAngle + spread);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    // Blips (interiors, enemies, citizens, police, vehicles, pickups)
    for (const b of blips) {
      if (b.kind === 'mission' || b.kind === 'waypoint') continue;
      const p = toLocal(b.x, b.z);
      if (b.kind === 'interior') {
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(p.x - 2.5, p.y - 2.5, 5, 5);
      } else if (b.kind === 'enemy') {
        ctx.fillStyle = '#f43f5e';
        ctx.fillRect(p.x - 2.5, p.y - 2.5, 5, 5);
      } else if (b.kind === 'citizen') {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
        ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
      } else if (b.kind === 'police') {
        ctx.fillStyle = flashPhase ? '#38bdf8' : '#f43f5e';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (b.kind === 'pickup') {
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
      } else {
        ctx.fillStyle = 'rgba(226, 232, 240, 0.52)';
        ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      }
    }

    ctx.restore();

    // Clamped Mission Beacon on minimap edge
    if (mission) {
      const dx = (mission.targetX - playerX) * scale;
      const dz = (mission.targetZ - playerZ) * scale;
      const cos = Math.cos(camYaw);
      const sin = Math.sin(camYaw);
      const rx = dx * cos - dz * sin;
      const ry = dx * sin + dz * cos;
      const clampedX = Math.max(8, Math.min(w - 8, cx + rx));
      const clampedY = Math.max(8, Math.min(h - 8, cy + ry));
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(clampedX, clampedY, 4.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#090e18';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Clamped Custom Waypoint Beacon on minimap edge
    if (waypoint) {
      const dx = (waypoint.x - playerX) * scale;
      const dz = (waypoint.z - playerZ) * scale;
      const cos = Math.cos(camYaw);
      const sin = Math.sin(camYaw);
      const rx = dx * cos - dz * sin;
      const ry = dx * sin + dz * cos;
      const clampedX = Math.max(8, Math.min(w - 8, cx + rx));
      const clampedY = Math.max(8, Math.min(h - 8, cy + ry));
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath();
      ctx.arc(clampedX, clampedY, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#090e18';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // North ("N") indicator rotating along radar border
    const nRad = camYaw - Math.PI / 2;
    const nx = cx + Math.cos(nRad) * (cx - 10);
    const ny = cy + Math.sin(nRad) * (cy - 10);
    ctx.fillStyle = 'rgba(11, 16, 27, 0.9)';
    ctx.beginPath();
    ctx.arc(nx, ny, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 9px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', nx, ny + 0.5);

    // Center Player Heading Arrow (relative to camera rotation)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-playerYaw + Math.PI + camYaw);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(4.5, 5);
    ctx.lineTo(-4.5, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }, [playerX, playerZ, playerYaw, camYaw, wanted, mission, waypoint, blips]);

  const hpPct = Math.max(0, Math.min(100, (health / maxHealth) * 100));
  const armorPct = Math.max(0, Math.min(100, (armor / maxArmor) * 100));
  const thirdPct = Math.max(0, Math.min(100, inVehicle ? nitro : stamina));

  return (
    <div className="overflow-hidden rounded-xl border border-white/15 bg-[#0b101b]/88 p-2 shadow-2xl backdrop-blur-md">
      <canvas ref={canvasRef} width={228} height={148} className="block max-w-full rounded-md" />

      {/* Integrated GTA-style base vitals bars: Health (Green), Armor (Blue), Stamina/Nitro (Yellow) */}
      <div className="mt-1.5 grid grid-cols-3 gap-1">
        <div className="h-2 overflow-hidden rounded-xs bg-slate-800" title={`Salud: ${health}`}>
          <div
            className="h-full bg-emerald-500 transition-[width] duration-100"
            style={{ width: `${hpPct}%` }}
          />
        </div>
        <div className="h-2 overflow-hidden rounded-xs bg-slate-800" title={`Blindaje: ${armor}`}>
          <div
            className="h-full bg-sky-400 transition-[width] duration-100"
            style={{ width: `${armorPct}%` }}
          />
        </div>
        <div
          className="h-2 overflow-hidden rounded-xs bg-slate-800"
          title={inVehicle ? `Nitro: ${nitro}` : `Resistencia: ${stamina}`}
        >
          <div
            className="h-full bg-amber-400 transition-[width] duration-100"
            style={{ width: `${thirdPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
