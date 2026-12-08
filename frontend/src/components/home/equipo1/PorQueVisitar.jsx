export default function PorQueVisitar() {
  return (
    <section id="por-que-visitar" className="bg-manta py-0">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="text-center">
          <p className="text-sm font-bold tracking-widest text-maiz">¿POR QUÉ VISITAR?</p>
          <h2 className="mt-2 text-4xl font-extrabold text-bosque-oscuro">¿Por qué visitar Las Moras?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-carbon/80">
            Porque hay lugares que se visitan y lugares que se viven. Las Moras es de los segundos.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="rounded-3xl bg-white p-8 text-center shadow-md border-2 border-dashed border-maiz">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-manta border-2 border-bosque text-4xl">🧵</div>
            <h3 className="mt-5 text-2xl font-extrabold text-bosque-oscuro">Una cultura viva</h3>
            <p className="mt-3 text-carbon/80 leading-relaxed">En Las Moras la tradición sigue viva en cada puntada. Las mujeres bordan a mano historias de su pueblo, los abuelos siguen hablando ñatho y cada color tiene un significado. Aquí no vienes a ver una cultura, vienes a vivirla, a tocarla y a llevarte un pedacito de ella en tu corazón.</p>
          </article>

          <article className="rounded-3xl bg-white p-8 text-center shadow-md border-2 border-dashed border-maiz">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-manta border-2 border-bosque text-4xl">🌲</div>
            <h3 className="mt-5 text-2xl font-extrabold text-bosque-oscuro">Naturaleza y calma</h3>
            <p className="mt-3 text-carbon/80 leading-relaxed">Bosque, cerros y aire limpio. Sin ruido, sin prisa, sin tráfico. Solo el sonido del viento entre los árboles y tiempo para ti. Ven a caminar, a respirar profundo y a descansar de verdad.</p>
          </article>

          <article className="rounded-3xl bg-white p-8 text-center shadow-md border-2 border-dashed border-maiz">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-manta border-2 border-bosque text-4xl">❤️</div>
            <h3 className="mt-5 text-2xl font-extrabold text-bosque-oscuro">Gente que te recibe</h3>
            <p className="mt-3 text-carbon/80 leading-relaxed">Aquí no eres un turista más. Eres una visita que se espera con cariño. Te invitan a su mesa, te comparten su comida casera y te cuentan su vida como si fueras de la casa. La gente de Las Moras no solo te enseña su pueblo, te abre su corazón.</p>
          </article>
        </div>

        {/* FRASE EN OTOMI */}
        <div className="mt-12 text-center">
          <p className="text-2xl md:text-3xl font-extrabold text-[#B8336A]">“Nt’ot’e Las Moras, nt’ot’e ngu”</p>
          <p className="mt-2 text-carbon/70 italic">En Las Moras, todos son familia</p>
        </div>

        <div className="mt-8 text-center">
          <a href="#conoce-las-moras" className="inline-block rounded-full bg-bosque-oscuro px-8 py-3 font-extrabold text-manta shadow">
            Cómo llegar →
          </a>
        </div>

      </div>

    </section>
  )
}