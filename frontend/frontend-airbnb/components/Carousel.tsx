import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const categories = [
  { name: "Amazing views", image: "/Amazing Views.png" },
  { name: "Lakefront", image: "/Lakefront.png" },
  { name: "Caves", image: "/Caves.png" },
  { name: "OMG!", image: "/OMG!.png" },
  { name: "Earth homes", image: "/Earth homes.png" },
  { name: "Treehouses", image: "/Treehouses.png" },
  { name: "Mansions", image: "/Mansions.png" },
  { name: "Cabins", image: "/Cabins.png" },
  { name: "Amazing pools", image: "/Amazing Pools.png" },
  { name: "Islands", image: "/Islands.png" },
  { name: "Beachfront", image: "/Beachfront.png" },
  { name: "Trending", image: "/Trending.png" },
];

export default function CarouselSize() {
  return (
    <Carousel
      opts={{
        align: "start",
      }}
      className="w-full max-w-7xl mx-auto pt-10"
    >
      <CarouselContent className="-ml-5">
        {categories.map((category, index) => (
          <CarouselItem key={index} className="pl-5 md:basis-1/6 lg:basis-1/6 flex items-center justify-center ">
            <div className="p-1">
              <Card className="relative group w-40 h-26 cursor-pointer flex flex-col items-center justify-center pt-2">
                {/* Imagem do Carrossel */}
                <div className="relative w-6 h-6 overflow-hidden flex items-center justify-center">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Nome da categoria */}
                <CardContent className="-mt-5 text-center">
                  <p className="font-semibold text-base text-gray-700 pt-5">{category.name}</p>
                </CardContent>

                {/* Linha preta no hover */}
                <div className="absolute -bottom-1 left-0 right-0 h-0 mt-1 border-b-2 border-transparent group-hover:border-black transition-all duration-300 "></div>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      {/* Botões de Navegação */}
      <CarouselPrevious className="absolute top-1/2  transform -translate-y-1/2 p-2 bg-white rounded-full shadow-lg cursor-pointer">
        Prev
      </CarouselPrevious>
      <CarouselNext className="absolute top-1/2  transform -translate-y-1/2 p-2 bg-white rounded-full shadow-lg cursor-pointer">
        Next
      </CarouselNext>
    </Carousel>
  );
}
