import { useState } from 'react';
import { Check, Copy, FolderTree } from 'lucide-react';
import {
  ART_AND_SYSTEMS_DATA,
  CORRECTION_MATRIX_2026,
  CPP_SOURCE_FILES,
  PBR_MATERIAL_STANDARDS_2026,
  QA_AUDIT_CHECKLIST_2026,
  SMOOTH_GEOMETRY_AND_PHYSICS_2026,
  UE5_FOLDER_TREE,
  WORLD_PARTITION_STRATEGY,
  ZONES_AND_ROUTES_2026,
} from '../data/ue5Architecture';

interface UE5StudioPanelsProps {
  activeTab: 'architecture' | 'cpp' | 'design';
}

export function UE5StudioPanels({ activeTab }: UE5StudioPanelsProps) {
  const [selectedFileId, setSelectedFileId] = useState(CPP_SOURCE_FILES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedFile =
    CPP_SOURCE_FILES.find((f) => f.id === selectedFileId) ?? CPP_SOURCE_FILES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(selectedFile.code);
      setCopiedId(selectedFile.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <div className="absolute inset-0 z-20 overflow-y-auto bg-[#0b0e14] px-6 pb-12 pt-20 text-slate-200">
      <div className="mx-auto max-w-6xl">
        {activeTab === 'architecture' && (
          <div className="space-y-10">
            <header className="border-b border-white/10 pb-6">
              <p className="text-xs font-medium text-sky-400">
                Unreal Engine 5.4+ · C++20 / Blueprints · World Partition · Lima Real 2026
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold text-white [text-wrap:balance]">
                Arquitectura Modular, Data Layers de Infraestructura 2026 y Streaming 60 FPS
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
                Subsistemas y Data Layers para escalar entre la Costa Verde, Vía Expresa /
                Metropolitano, Metro Línea 1 y 2, Gamarra, Lima Norte y el complejo Callao Puerto /
                Nuevo Jorge Chávez.
              </p>
            </header>

            {/* Folder Tree & Classes Grid */}
            <section>
              <div className="mb-4 flex items-center gap-2">
                <FolderTree className="h-4 w-4 text-amber-400" />
                <h2 className="font-display text-xl font-bold text-white">
                  01. Estructura de Carpetas y Clases Base
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {UE5_FOLDER_TREE.map((folder) => (
                  <div
                    key={folder.path}
                    className="rounded-lg border border-white/10 bg-[#111622] p-5"
                  >
                    <div className="flex items-baseline justify-between gap-2 border-b border-white/10 pb-2.5">
                      <span className="font-mono-tabular text-xs font-semibold text-amber-300">
                        {folder.path}
                      </span>
                      <span className="text-xs text-slate-400">{folder.module}</span>
                    </div>
                    <ul className="mt-3 space-y-2.5 text-xs">
                      {folder.classes.map((cls) => (
                        <li key={cls.name} className="leading-relaxed">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono-tabular font-semibold text-white">
                              {cls.name}
                            </span>
                            <span className="text-slate-500">·</span>
                            <span className="font-mono-tabular text-sky-400">{cls.base}</span>
                          </div>
                          <p className="mt-0.5 text-slate-400">{cls.role}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* World Partition 60 FPS Optimization Strategy */}
            <section className="border-t border-white/10 pt-8">
              <h2 className="font-display text-xl font-bold text-white">
                02. Estrategia de Optimización en World Partition (60 FPS Estables)
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Gestión simultánea de viaducto Línea 1, túneles y desvíos de Línea 2, puerto del
                Callao, cerros densos y horizonte del Océano Pacífico.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {WORLD_PARTITION_STRATEGY.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-white/10 bg-[#111622] p-5"
                  >
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <p className="font-mono-tabular mt-1 text-xs text-sky-400">{item.metric}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 03. Checklist QA Técnico: Escala, Colisiones y UVs */}
            <section className="border-t border-white/10 pt-8">
              <h2 className="font-display text-xl font-bold text-white">
                03. Auditoría QA: Escala Métrica, Colisiones y UVs
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Verificación de proporciones reales (1.80 m vs. estaciones de 3.40 m libres),
                colliders continuos y mapeo métrico sin estiramiento.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                {QA_AUDIT_CHECKLIST_2026.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-lg border border-white/10 bg-[#111622] p-5"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                      <h3 className="text-sm font-semibold text-white">{group.category}</h3>
                      <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                        {group.status}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
                      {group.items.map((it) => (
                        <li key={it} className="flex gap-2">
                          <span className="text-emerald-400">✓</span>
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'cpp' && (
          <div className="space-y-6">
            <header className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-medium text-amber-400">
                  Código Base Funcional · C++20 para Unreal Engine 5.4+ (Lima 2026)
                </p>
                <h1 className="font-display mt-1.5 text-3xl font-bold text-white">
                  Data Assets 2026, Tráfico Mixto, Economía Realpolitik, Cámara y Búsqueda
                </h1>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-2 rounded-lg border border-white/15 bg-[#151b28] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e2638]"
              >
                {copiedId === selectedFile.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-300" />
                    <span>Copiar Archivo</span>
                  </>
                )}
              </button>
            </header>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[290px_1fr]">
              <aside className="space-y-2">
                {CPP_SOURCE_FILES.map((file) => {
                  const active = file.id === selectedFile.id;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => setSelectedFileId(file.id)}
                      className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                        active
                          ? 'border-amber-400/60 bg-[#151c2c] text-white'
                          : 'border-white/10 bg-[#111622] text-slate-300 hover:bg-[#151b28]'
                      }`}
                    >
                      <div className="font-mono-tabular text-xs font-semibold">
                        {file.filename}
                      </div>
                      <div className="mt-1 text-[11px] text-slate-400">{file.module}</div>
                    </button>
                  );
                })}
              </aside>

              <div className="min-w-0 rounded-lg border border-white/10 bg-[#0d111a]">
                <div className="border-b border-white/10 px-4 py-3">
                  <div className="font-mono-tabular text-xs font-semibold text-amber-300">
                    Source/NuevaLima/{selectedFile.filename}
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{selectedFile.summary}</p>
                </div>
                <pre className="font-mono-tabular max-h-[68vh] overflow-auto p-4 text-xs leading-relaxed text-slate-200">
                  <code>{selectedFile.code}</code>
                </pre>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'design' && (
          <div className="space-y-10">
            <header className="border-b border-white/10 pb-6">
              <p className="text-xs font-medium text-sky-400">
                Urbanismo Contemporáneo · Lima y Callao 2026 · Dirección de Arte y Sistemas
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold text-white">
                Corrección Urbana 2026, Zonas Clave, Tráfico Mixto y Economía Realpolitik
              </h1>
            </header>

            {/* 01. Matriz de Corrección Urbana (Antes vs Lima Real 2026) */}
            <section>
              <h2 className="font-display text-xl font-bold text-white">
                01. Matriz de Corrección Urbana (Antes vs. Lima Real 2026)
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Sustitución de clichés retro-neón por la infraestructura vigente, fricción vial y
                dinámicas urbanas contemporáneas de Lima Metropolitana y el Callao.
              </p>
              <div className="mt-4 overflow-x-auto rounded-lg border border-white/10 bg-[#111622]">
                <table className="w-full min-w-[760px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/10 bg-[#161d2d] text-slate-300">
                      <th className="px-4 py-3 font-semibold">Eje Urbano / Sistémico</th>
                      <th className="px-4 py-3 font-semibold text-rose-300">Enfoque Previo (Obsoleto)</th>
                      <th className="px-4 py-3 font-semibold text-emerald-300">Lima Real 2026</th>
                      <th className="px-4 py-3 font-semibold text-sky-300">Implementación Jugable / UE5</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {CORRECTION_MATRIX_2026.map((row) => (
                      <tr key={row.eje} className="align-top">
                        <td className="px-4 py-3 font-semibold text-white">{row.eje}</td>
                        <td className="px-4 py-3 leading-relaxed text-slate-400">{row.antes}</td>
                        <td className="px-4 py-3 leading-relaxed text-slate-200">{row.lima2026}</td>
                        <td className="px-4 py-3 leading-relaxed text-sky-300">{row.sistemaUE5}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 02. Diseño de Zonas y Rutas Clave */}
            <section className="border-t border-white/10 pt-8">
              <h2 className="font-display text-xl font-bold text-white">
                02. Diseño de Macro-Zonas, POIs y Rutas Estructurantes (2026)
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {ZONES_AND_ROUTES_2026.map((z) => (
                  <div key={z.macroZona} className="rounded-lg border border-white/10 bg-[#111622] p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-amber-300">{z.macroZona}</h3>
                      <span className="text-[11px] text-slate-400">{z.distritos}</span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-200">
                      <span className="font-semibold text-white">POIs: </span>
                      {z.pois}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-sky-300">
                      <span className="font-semibold text-white">Vías y Transporte: </span>
                      {z.rutas}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      <span className="font-semibold text-slate-300">Dinámica 2026: </span>
                      {z.dinamica}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 03. Clima Costero Realista */}
            <section className="border-t border-white/10 pt-8">
              <h2 className="font-display text-xl font-bold text-white">
                03. Sistema Climático Costero de Lima
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {ART_AND_SYSTEMS_DATA.weatherStates.map((w) => (
                  <div key={w.name} className="rounded-lg border border-white/10 bg-[#111622] p-5">
                    <h3 className="text-sm font-semibold text-white">{w.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{w.lighting}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{w.surfaces}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 04. Ajustes en IA de Tráfico Mixto, Economía Realpolitik y Facciones */}
            <section className="border-t border-white/10 pt-8">
              <h2 className="font-display text-xl font-bold text-white">
                04. IA de Tráfico Mixto, Economía Dual y Facciones (2026)
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {ART_AND_SYSTEMS_DATA.economyAndFactions.map((e) => (
                  <div key={e.title} className="rounded-lg border border-white/10 bg-[#111622] p-5">
                    <h3 className="text-sm font-semibold text-white">{e.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{e.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 05. Estándares PBR, Texel Density y Post Process Volume */}
            <section className="border-t border-white/10 pt-8">
              <h2 className="font-display text-xl font-bold text-white">
                05. Estándares Técnicos de Materiales PBR y Post-Procesado
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {PBR_MATERIAL_STANDARDS_2026.map((std) => (
                  <div key={std.title} className="rounded-lg border border-white/10 bg-[#111622] p-5">
                    <h3 className="text-sm font-semibold text-white">{std.title}</h3>
                    <p className="font-mono-tabular mt-1 text-[11px] text-amber-300">{std.spec}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{std.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 06. Suavizado de Geometría, Físicas de Superficie y Cinemática */}
            <section className="border-t border-white/10 pt-8">
              <h2 className="font-display text-xl font-bold text-white">
                06. Suavizado Orgánico, Físicas de Superficie y Cinemática de Apertura
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {SMOOTH_GEOMETRY_AND_PHYSICS_2026.map((item) => (
                  <div key={item.title} className="rounded-lg border border-white/10 bg-[#111622] p-5">
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <p className="font-mono-tabular mt-1 text-[11px] text-sky-300">{item.spec}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
