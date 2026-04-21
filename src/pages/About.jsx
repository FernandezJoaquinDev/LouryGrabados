import logo from "../assets/loury-logo.png";

export default function About() {
  return (
    <section className="px-4 py-16 md:py-1 bg-gray-200 md:mt-0.5">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex justify-center">
          <img
            src={logo}
            alt="LouryGrabados"
            className="w-40 h-40 md:w-48 md:h-48 object-cover rounded-full border-4 border-green-800 shadow-xl"
          />
        </div>

        <div className="mt-5 border-2 border-green-800 rounded-2xl p-6 md:p-6 bg-white shadow-md">
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            Hola! Me llamo{" "}
            <span className="font-semibold text-green-900">Loury</span>, soy de
            Tucumán y me dedico al grabado en vidrio, creando piezas únicas
            pensadas para acompañar momentos especiales.
            <br />
            <br />
            Cada trabajo está hecho con dedicación y precisión, buscando que
            cada detalle refleje una historia.
            <br />
            <br />
            Si te interesa mi trabajo, no dudes en contactarme por mi Instagram.
            <br />
          </p>

          <div className="mt-4">
            <a
              href="https://www.instagram.com/loury_grabados/"
              target="_blank"
              className="inline-block px-6 py-3 border border-green-800 text-green-800 rounded-lg hover:bg-green-800 hover:text-white transition"
            >
              Ver Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
