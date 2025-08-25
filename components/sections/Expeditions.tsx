import Image from "next/image"
import { Card, CardContent } from "../ui/card"
import { Button } from "../ui/button"
import { Compass, ChevronRight } from "lucide-react"
import Link from "next/link"
const expeditions = [
  {
    title: "Surf camp",
    description: "Aprende a surfear en las playas más hermosas de Baja California Sur.",
    price: 1249,
    image: "/images/surf-camp.jpeg",
  },
  {
    title: "Safari La Ventana",
    description: "Descubre la magia del Golfo de California y sus increíbles especies marinas en este safari único.",
    price: 119,
    image: "/images/orca-safari.jpg",
    link: "/expediciones/safari-la-ventana",
  },
  {
    title: "Safari Bahía Magdalena",
    description: "Vive el safari más salvaje del Pacífico durante la espectacular corrida de sardinas.",
    price: 179,
    image: "/images/marlin-safari.jpg",
    link: "/expediciones/safari-bahia-magdalena",
  },
  {
    title: "Buceo en Cabo Pulmo",
    description: "Explora los arrecifes de coral y cardúmenes de peces en el Parque Nacional Marino de Cabo Pulmo.",
    price: 175,
    image: "/images/buceo-cabo-pulmo.jpeg",
  },
  {
    title: "Avistamiento de Ballena Gris",
    description:
      "Vive un encuentro cercano con las majestuosas ballenas grises en su hábitat natural en Baja California.",
    price: 110,
    image: "/images/ballena-gris-safari.jpeg",
    link: "/expediciones/ballena-gris",
  },
]
export const Expeditions = () => {
  return (
    <section id="expediciones" className="py-16 bg-bone">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-sans mb-4 text-slate">Nuestras Expediciones</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Descubre nuestras increíbles aventuras diseñadas para que vivas experiencias inolvidables en contacto con la
            naturaleza.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Avistamiento de Ballenas */}
          {expeditions.map((expedition, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="relative h-48">
                <Image
                  src={expedition.image || "/placeholder.svg?height=400&width=600"}
                  alt={expedition.title}
                  width={600}
                  height={400}
                  className="h-full w-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Compass className="h-5 w-5 text-slate" />
                  <h3 className="font-semibold text-lg">{expedition.title}</h3>
                </div>
                <p className="text-gray-600 mb-4">{expedition.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-slate font-semibold">
                    Desde $
                    {new Intl.NumberFormat("en-US", {
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    }).format(expedition.price)}{" "}
                    usd
                  </span>
                </div>
                <div className="flex justify-end">
                  {expedition.link ? (
                    <Link href={expedition.link}>
                      <Button variant="outline" size="sm" className="flex items-center gap-1 mt-4 bg-transparent">
                        Detalles <ChevronRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  ) : (
                    <Button variant="outline" size="sm" className="flex items-center gap-1 mt-4 bg-transparent">
                      Detalles <ChevronRight className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
