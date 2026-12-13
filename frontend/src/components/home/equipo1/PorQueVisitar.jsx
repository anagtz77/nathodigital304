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
          <article className="overflow-hidden rounded-3xl bg-white text-center shadow-md border-2 border-dashed border-maiz">
            <img src="/img/comunidad/visitar-cultura.jpg" alt="Mujer tejiendo en telar de cintura amarrado a un árbol" loading="lazy" className="h-64 w-full object-cover object-[50%_35%]" />
            <div className="p-8">
              <h3 className="text-2xl font-extrabold text-bosque-oscuro">Una cultura viva</h3>
              <p className="mt-3 text-carbon/80 leading-relaxed">En Las Moras la tradición sigue viva en cada puntada. Las mujeres bordan a mano historias de su pueblo, los abuelos siguen hablando ñatho y cada color tiene un significado. Aquí no vienes a ver una cultura, vienes a vivirla, a tocarla y a llevarte un pedacito de ella en tu corazón.</p>
            </div>
          </article>

          <article className="overflow-hidden rounded-3xl bg-white text-center shadow-md border-2 border-dashed border-maiz">
            <img src="/img/comunidad/visitar-naturaleza.jpg" alt="Ganado bajo un árbol en un cerro, con la presa al fondo" loading="lazy" className="h-64 w-full object-cover object-[50%_62%]" />
            <div className="p-8">
              <h3 className="text-2xl font-extrabold text-bosque-oscuro">Naturaleza y calma</h3>
              <p className="mt-3 text-carbon/80 leading-relaxed">Bosque, cerros y aire limpio. Sin ruido, sin prisa, sin tráfico. Solo el sonido del viento entre los árboles y tiempo para ti. Ven a caminar, a respirar profundo y a descansar de verdad.</p>
            </div>
          </article>

          <article className="overflow-hidden rounded-3xl bg-white text-center shadow-md border-2 border-dashed border-maiz">
            <img src="/img/comunidad/visitar-gente.jpg" alt="Artesano de la comunidad mostrando una pieza en la sala de artes" loading="lazy" className="h-64 w-full object-cover object-[50%_38%]" />
            <div className="p-8">
              <h3 className="text-2xl font-extrabold text-bosque-oscuro">Gente que te recibe</h3>
              <p className="mt-3 text-carbon/80 leading-relaxed">Aquí no eres un turista más. Eres una visita que se espera con cariño. Te invitan a su mesa, te comparten su comida casera y te cuentan su vida como si fueras de la casa. La gente de Las Moras no solo te enseña su pueblo, te abre su corazón.</p>
            </div>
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