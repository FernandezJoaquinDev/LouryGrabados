import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="px-4 py-12 md:py-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-green-900/20 rounded-2xl shadow-md p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-black leading-tight">
              Artesanía que refleja tu historia.
            </h2>

            <p className="mt-5 text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Explora nuestra colección de piezas en cristal talladas a mano.
              Cada grabado es un trabajo de precisión único, pensado para
              perdurar y acompañar tus momentos especiales.
            </p>

            <div className="mt-8 flex justify-center">
              <div className="w-16 h-[2px] bg-green-800"></div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
