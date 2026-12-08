// =========================================================
// TarjetaAuth.jsx — Marco común de "Iniciar sesión" y "Registro"
// y el campo de formulario que usan los dos.
// =========================================================
 
import GrecaOtomi from '../ui/GrecaOtomi'
 
export default function TarjetaAuth({ titulo, subtitulo, children }) {
  return (
    <section className="mx-auto max-w-md px-4 py-14">
      <div className="overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-carbon/5">
        <GrecaOtomi />
        <div className="p-8">
          <h1 className="text-3xl font-extrabold">{titulo}</h1>
          {subtitulo && <p className="mt-2 text-carbon/75">{subtitulo}</p>}
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </section>
  )
}
 
export function Campo({ id, etiqueta, ayuda, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block font-bold text-bosque-oscuro">
        {etiqueta}
      </label>
      <input
        id={id}
        name={id}
        required
        className="mt-1 w-full rounded-xl border-2 border-carbon/15 bg-manta px-4 py-2.5 outline-none transition focus:border-bosque"
        aria-describedby={ayuda ? `${id}-ayuda` : undefined}
        {...props}
      />
      {ayuda && (
        <p id={`${id}-ayuda`} className="mt-1 text-sm text-carbon/60">
          {ayuda}
        </p>
      )}
    </div>
  )
}
 
export function MensajeError({ children }) {
  if (!children) return null
  return (
    <p role="alert" className="rounded-xl border-l-4 border-grana bg-grana/10 px-4 py-3 font-semibold text-grana">
      {children}
    </p>
  )
}
