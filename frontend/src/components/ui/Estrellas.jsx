// =========================================================
// Estrellas.jsx — Muestra de 0 a 3 estrellas
//   <Estrellas cantidad={2} />          → ★★☆
//   <Estrellas cantidad={1} grande />   → más grandes (ventana de resultado)
// =========================================================
 
export default function Estrellas({ cantidad = 0, maximo = 3, grande = false }) {
  const tamano = grande ? 'text-5xl' : 'text-lg'
  return (
    <span className={`inline-flex gap-0.5 leading-none ${tamano}`} role="img" aria-label={`${cantidad} de ${maximo} estrellas`}>
      {Array.from({ length: maximo }, (_, i) => (
        <span key={i} className={i < cantidad ? 'text-maiz' : 'text-carbon/20'} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  )
}
