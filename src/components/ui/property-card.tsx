"use client";
import React from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

interface PropertyCardProps {
  image: string;
  price: string;
  period?: string;
  title: string;
  address: string;
  beds: number;
  baths: number;
  area: string;
  className?: string;
  imageHeight?: string;
}

const PropertyCard = ({
  image,
  price,
  period = "",
  title,
  address,
  beds,
  baths,
  area,
  className = "",
  imageHeight = "h-48",
}: PropertyCardProps) => {
  return (
    <Card
      className={`overflow-hidden rounded-xl shadow-md border border-primary-foreground ${className}`}
    >
      <div className={`relative ${imageHeight} w-full`}>
        <Image src={image} alt={title} fill className="object-cover" />
      </div>

      <CardHeader className="px-4 pb-0">
        <p className="text-2xl font-bold text-primary">
          {price}{" "}
          {period && (
            <span className="text-gray-500 text-sm font-normal">{period}</span>
          )}
        </p>
        <h3 className="text-2xl font-semibold text-gray-600">{title}</h3>
        <p className="text-gray-500 text-sm">{address}</p>
      </CardHeader>

      <CardContent className="px-4">
        <div className="border-t border-primary-foreground my-0" />
      </CardContent>

      <CardFooter className="flex items-center gap-6 px-4 pb-4 text-gray-600 text-sm">
        <div className="flex items-center gap-1">
          <Image src="/icons/bed.svg" alt="Bed" width={24} height={24} />
          <span>{beds}</span>
        </div>
        <div className="flex items-center gap-1">
          <Image
            src="/icons/bathroom.svg"
            alt="Bathroom"
            width={24}
            height={24}
          />
          <span>{baths}</span>
        </div>
        <div className="flex items-center gap-1">
          <Image src="/icons/area.svg" alt="Area" width={24} height={24} />
          <span>{area}</span>
        </div>
      </CardFooter>
    </Card>
  );
};
export default PropertyCard;
