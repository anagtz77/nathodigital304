export default function GaleriaComunidad(){
  return(
    <section id="galeria-comunidad" className="mx-auto max-w-5xl scroll-mt-32 px-4 py-10" aria-labelledby="titulo-galeria">

      {/* EQUIPO 1: SU CODIGO VA AQUI */}

      <div className="text-center">
        <p className="text-sm font-bold tracking-widest text-maiz">GALERÍA</p>
        <h2 id="titulo-galeria" className="mt-2 text-4xl font-extrabold text-bosque-oscuro">Imágenes de la comunidad</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-carbon/80">
          Un pedacito de Las Moras en fotos. Esto es lo que vas a ver cuando vengas.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {/* FOTO 1 */}
        <figure className="rounded-3xl overflow-hidden bg-white shadow-md border-2 border-dashed border-maiz">
          <img src="/img/comunidad/bordado.jpg" alt="Bordado otomí de Las Moras" className="w-full h-56 object-cover" />
          <figcaption className="p-5 text-center">
            <h3 className="font-extrabold text-bosque-oscuro">Bordados con historia</h3>
            <p className="mt-1 text-sm text-carbon/80">"Hilos de colores que conservan la historia y la identidad de nuestra gente."</p>
          </figcaption>
        </figure>

        {/* FOTO 2 */}
        <figure className="rounded-3xl overflow-hidden bg-white shadow-md border-2 border-dashed border-maiz">
          <img src="/img/comunidad/presa.jpg" alt="Presa de San Luis Taxhimay" className="w-full h-56 object-cover" />
          <figcaption className="p-5 text-center">
            <h3 className="font-extrabold text-bosque-oscuro">Presa Taxhimay</h3>
            <p className="mt-1 text-sm text-carbon/80">“Las moras y la presa de taxhimay, unidos por la belleza de su entorno”</p>
          </figcaption>
        </figure>

        {/* FOTO 3 */}
        <figure className="rounded-3xl overflow-hidden bg-white shadow-md border-2 border-dashed border-maiz">
          <img src="/img/comunidad/iglesia.jpg" alt="Iglesia de Las Moras" className="w-full h-56 object-cover" />
          <figcaption className="p-5 text-center">
            <h3 className="font-extrabold text-bosque-oscuro">El corazón del pueblo</h3>
            <p className="mt-1 text-sm text-carbon/80">“Donde la fe, la historia y la comunidad laten juntas.”</p>
          </figcaption>
        </figure>

        {/* FOTO 4 */}
        <figure className="rounded-3xl overflow-hidden bg-white shadow-md border-2 border-dashed border-maiz">
          <img src="/img/comunidad/gastronomia.jpg" alt="gastronomia de Las Moras" className="w-full h-56 object-cover" />
          <figcaption className="p-5 text-center">
            <h3 className="font-extrabold text-bosque-oscuro">Sabores con tradicion</h3>
            <p className="mt-1 text-sm text-carbon/80">"Recetas que pasan de generación en generación y mantienen viva nuestra comunidad."</p>
          </figcaption>
        </figure>

        {/* FOTO 5 */}
        <figure className="rounded-3xl overflow-hidden bg-white shadow-md border-2 border-dashed border-maiz">
          <img src="/img/comunidad/paisaje.jpg" alt="Paisaje de Las Moras" className="w-full h-56 object-cover" />
          <figcaption className="p-5 text-center">
            <h3 className="font-extrabold text-bosque-oscuro">Bosque y cerros</h3>
            <p className="mt-1 text-sm text-carbon/80">"Entre árboles,montañas y vegetacion, la naturaleza llena de vida cada rincon."</p>
          </figcaption>
        </figure>

        {/* FOTO 6 */}
        <figure className="rounded-3xl overflow-hidden bg-white shadow-md border-2 border-dashed border-maiz">
          <img src="/img/comunidad/fiesta.jpg" alt="Fiesta en Las Moras" className="w-full h-56 object-cover" />
          <figcaption className="p-5 text-center">
            <h3 className="font-extrabold text-bosque-oscuro">Fiesta en el pueblo</h3>
            <p className="mt-1 text-sm text-carbon/80">"Con música,sabores y tradiciones, la comunidad mantiene viva su identidad."</p>
          </figcaption>
        </figure>

      </div>

      {/* GRECA LARGA - ABARCA TODA LA PANTALLA */}
      <div className="relative left-1/2 -translate-x-1/2 w-screen h-[28px] bg-[#1E3D27] overflow-hidden mt-10">
        <div className="w-full h-full" style={{ background: "repeating-linear-gradient(90deg, #1E3D27 0 14px, #FBF6EC 14px 16px, #B8336A 16px 30px, #FBF6EC 30px 32px, #E9B33C 32px 40px, #FBF6EC 40px 42px, #1E3D27 42px 56px)" }} />
      </div>

      {/* EQUIPO 1: HASTA AQUI */}

    </section>
  )
}