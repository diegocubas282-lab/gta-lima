import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { Music2, Pause, Play, Upload, Volume2 } from 'lucide-react';

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const [trackName, setTrackName] = useState('Sin MP3 seleccionado');
  const [hasTrack, setHasTrack] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [error, setError] = useState('');

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => () => {
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
  }, []);

  const chooseTrack = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('audio/') && !file.name.toLowerCase().endsWith('.mp3')) {
      setError('Selecciona un archivo de audio MP3.');
      return;
    }
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setTrackName(file.name);
    setHasTrack(true);
    setPlaying(false);
    setError('');
    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.load();
    }
  };

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio || !hasTrack) return;
    setError('');
    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setError('No se pudo reproducir este archivo. Prueba con otro MP3.');
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="pointer-events-auto fixed bottom-4 left-4 z-40 w-[min(340px,calc(100vw-2rem))] rounded-xl border border-white/15 bg-[#0b101b]/95 p-3 text-slate-100 shadow-2xl backdrop-blur">
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/15 text-amber-300">
          <Music2 size={18} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">Música del juego</p>
          <p className="truncate text-xs text-slate-300" title={trackName}>{trackName}</p>
        </div>
        <button type="button" onClick={togglePlayback} disabled={!hasTrack} aria-label={playing ? 'Pausar música' : 'Reproducir música'} className="rounded-lg bg-white/10 p-2 text-white hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40">
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <label className="cursor-pointer rounded-lg bg-amber-400 p-2 text-slate-950 hover:bg-amber-300" title="Elegir MP3">
          <Upload size={16} />
          <input className="sr-only" type="file" accept=".mp3,audio/mpeg,audio/*" onChange={chooseTrack} />
        </label>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <Volume2 size={14} className="shrink-0 text-slate-400" />
        <input aria-label="Volumen de música" className="h-1 min-w-0 flex-1 accent-amber-400" type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
        <span className="w-8 text-right text-[10px] tabular-nums text-slate-400">{Math.round(volume * 100)}%</span>
      </div>
      {error && <p role="alert" className="mt-2 text-[11px] text-rose-300">{error}</p>}
      <p className="mt-2 text-[10px] leading-4 text-slate-500">Elige un MP3 de tus archivos. La reproducción empieza al pulsar Play.</p>
      <audio ref={audioRef} loop onEnded={() => setPlaying(false)} onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
    </section>
  );
}
