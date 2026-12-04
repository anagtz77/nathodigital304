import { useEffect, useRef, useState } from 'react'
import { formatearTiempo } from '../../utils/tiempo'
 
export default function ReproductorAudio({ src, texto = 'Escuchar en otomí' }) {
  const audio = useRef(null) // acceso directo a la etiqueta <audio>
  const [sonando, setSonando] = useState(false)
  const [actual, setActual] = useState(0)
  const [duracion, setDuracion] = useState(0)
 
  // Si cambia el audio (otro cuento), se reinicia el reproductor
  useEffect(() => {
    setSonando(false)
    setActual(0)
  }, [src])
 
  if (!src) {
    return (
      <div className="flex items-center gap-4 rounded-2xl bg-manta-oscura p-4 text-carbon/70">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-carbon/10 text-xl" aria-hidden="true">🔇</span>
        <b>Audio pendiente de grabar con la comunidad</b>
      </div>
    )
  }
 
  const alternar = () => {
    if (sonando) audio.current.pause()
    else audio.current.play()
  }
 
  const porcentaje = duracion ? (actual / duracion) * 100 : 0
 
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-bosque p-4 text-manta">
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        onPlay={() => setSonando(true)}
        onPause={() => setSonando(false)}
        onEnded={() => setSonando(false)}
        onTimeUpdate={(e) => setActual(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuracion(e.currentTarget.duration)}
      />
      <button
        type="button"
        onClick={alternar}
        aria-label={sonando ? 'Pausar' : 'Reproducir'}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-maiz text-xl text-bosque-oscuro hover:bg-manta"
      >
        {sonando ? '❚❚' : '▶'}
      </button>
      <b className="hidden sm:block">{texto}</b>
      <div className="h-2 flex-1 rounded-full bg-manta/30" aria-hidden="true">
        <div className="h-full rounded-full bg-maiz" style={{ width: `${porcentaje}%` }} />
      </div>
      <small className="tabular-nums">
        {formatearTiempo(actual)} / {formatearTiempo(duracion)}
      </small>
    </div>
  )
}
