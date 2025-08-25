import Image from "next/image"
import { Button } from "../ui/button"

export const Hero = () => {
  return (
    <section id="inicio" className="relative">
      <div className="absolute inset-0">
        <Image
          src="/images/background.jpg"
          alt="Vista aérea de ballenas nadando en aguas turquesas"
          width={1920}
          height={1200}
          className="h-full w-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate/70 to-slate/30" />
      </div>
      <div className="container relative py-16 md:py-24 lg:py-32">
        <div className="max-w-xl space-y-4 md:space-y-5">
          <h1 className="text-3xl font-sans  tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Descubre la magia del agua y la tierra
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-heading">
            Expediciones únicas para vivir la aventura de tu vida en las playas más hermosas de Baja California Sur.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button
              variant="outline"
              size="lg"
              className="text-white border-white/20 bg-transparent backdrop-blur-sm hover:bg-white/5 w-full sm:w-auto"
            >
              Reserva tu aventura
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-white border-white/20 bg-transparent backdrop-blur-sm hover:bg-white/5 w-full sm:w-auto"
            >
              Ver expediciones
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
