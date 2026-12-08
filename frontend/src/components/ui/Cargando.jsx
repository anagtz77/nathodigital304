// Cargando.jsx — Indicador de carga: un rombo que gira
export default function Cargando({ texto = 'Cargando…' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24" role="status">
      <div className="h-10 w-10 rotate-45 animate-spin rounded-md bg-maiz" aria-hidden="true" />
      <p className="font-bold text-bosque">{texto}</p>
    </div>
  )
}
