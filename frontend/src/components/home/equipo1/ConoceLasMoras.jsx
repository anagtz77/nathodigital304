export default function ConoceLasMoras(){
  return(
    <section id="conoce-las-moras" className="mx-auto max-w-5xl scroll-mt-32 px-4 py-10" aria-labelledby="titulo-conoce">

      {/* EQUIPO 1: SU CODIGO VA AQUI */}

      <div className="text-center">
        <p className="text-sm font-bold tracking-widest text-maiz">CONOCE LAS MORAS</p>
        <h2 id="titulo-conoce" className="mt-2 text-4xl font-extrabold text-bosque-oscuro">Conoce Las Moras</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-carbon/80">
          Un pueblo otomí que guarda su historia entre el bosque, la presa y sus bordados.
        </p>
      </div>

      <div className="mt-10 space-y-6">

        {/* DONDE SE UBICA */}
        <div className="rounded-3xl bg-white p-8 shadow-md border-2 border-dashed border-maiz">
          <h3 className="text-2xl font-extrabold text-bosque-oscuro">📍 ¿Dónde se ubica?</h3>
          <p className="mt-3 text-carbon/80 leading-relaxed">
            Las Moras es una comunidad otomí del municipio de <b>Villa del Carbón, Estado de México</b>, a solo <b>8 km de la cabecera municipal</b>, al norte del Estado de México y a unas 2 horas de la Ciudad de México.
          </p>
          <p className="mt-3 text-carbon/80 leading-relaxed">
            Está rodeada de bosque y cerros, y colinda con la <b>Presa de San Luis Taxhimay</b>, uno de los paisajes más bonitos de la región.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <span className="rounded-full bg-manta px-4 py-1 text-sm font-bold text-bosque-oscuro">🌲 Bosque y cerros</span>
            <span className="rounded-full bg-manta px-4 py-1 text-sm font-bold text-bosque-oscuro">💧 Presa Taxhimay cerca</span>
            <span className="rounded-full bg-manta px-4 py-1 text-sm font-bold text-bosque-oscuro">📍 A 8 km de Villa del Carbón</span>
          </div>
        </div>

        {/* HISTORIA */}
        <div className="rounded-3xl bg-white p-8 shadow-md border-2 border-dashed border-maiz">
          <h3 className="text-2xl font-extrabold text-bosque-oscuro">📖 Un poco de su historia</h3>
          <p className="mt-3 text-carbon/80 leading-relaxed">
            Las Moras forma parte de las 12 comunidades indígenas de Villa del Carbón que conservan la cultura otomí. Aquí la mayoría de las familias tiene raíces indígenas y sigue hablando <b>ñatho (otomí)</b>.
          </p>
          <p className="mt-3 text-carbon/80 leading-relaxed">
            Su historia vive en sus manos: las mujeres bordan a mano historias del pueblo, los abuelos cuentan la cosmovisión de sus antepasados y en la comunidad se está rescatando una zona arqueológica con ayuda del INAH.
          </p>
          <p className="mt-3 text-carbon/80 leading-relaxed">
            No es un pueblo de museo, es un pueblo vivo que te abre su casa.
          </p>
        </div>


        {/* MAPA */}
        <div className="rounded-3xl overflow-hidden bg-white shadow-md border-2 border-dashed border-maiz">
          <div className="bg-bosque-oscuro px-6 py-4">
            <p className="font-extrabold text-manta text-center">🗺️ Cómo llegar a Las Moras</p>
          </div>
          <iframe
            title="Mapa de Las Moras, Villa del Carbón"
            src="https://www.google.com/maps?q=Las%20Moras%2C%20Villa%20del%20Carb%C3%B3n%2C%20Estado%20de%20M%C3%A9xico&output=embed"
            className="w-full h-[380px] border-0"
            loading="lazy"
          />
          <div className="p-6 text-center">
            <p className="text-carbon/80">Villa del Carbón, Estado de México</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Las+Moras+Villa+del+Carbón+Estado+de+México"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block rounded-full bg-bosque-oscuro px-8 py-3 font-extrabold text-manta shadow"
            >
              Abrir en Google Maps →
            </a>
          </div>
        </div>

      </div>

     
      {/* EQUIPO 1: HASTA AQUI */}

    </section>
  )
}