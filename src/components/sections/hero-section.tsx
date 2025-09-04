"use client";
import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs-general";
import PropertyCard from "../ui/property-card";

const HeroSection = () => {
  return (
    <section className="py-0 bg-[#f7f7fd]" data-testid="hero-section">
      <div className="grid grid-cols-1 lg:grid-cols-2 justify-center max-w-7xl mx-4 lg:mx-auto">
        <div className="flex flex-col space-y-12">
          <div className="flex flex-col justify-center mt-20">
            <h1 className="text-5xl lg:text-7xl font-bold mb-4 text-center lg:text-left">
              Buy, rent, or sell your property easily
            </h1>
            <p className="text-lg w-full lg:w-[70%] text-center lg:text-left">
              A great platform to buy, sell, or even rent your properties
              without any commisions.
            </p>
          </div>
          <div className="flex justify-center lg:justify-start">
            <div className="flex flex-col items-start space-x-6 border-l-2 border-primary-foreground px-4">
              <span className="text-3xl font-bold text-primary">50k+</span>
              <span className="text-gray-500">renters</span>
            </div>
            <div className="flex flex-col items-start space-x-6 border-l-2 border-primary-foreground px-4">
              <span className="text-3xl font-bold text-primary">10k+</span>
              <span className="text-gray-500">properties</span>
            </div>
          </div>
          <Tabs defaultValue="rent">
            <TabsList className="w-full lg:w-[43%] bg-white p-2 rounded-t-lg">
              <TabsTrigger value="rent">Rent</TabsTrigger>
              <TabsTrigger value="buy">Buy</TabsTrigger>
              <TabsTrigger value="sell">Sell</TabsTrigger>
            </TabsList>
            <TabsContent value="rent">
              <div className="flex flex-col sm:flex-row items-center sm:gap-12 bg-white rounded-b-xl rounded-tr-xl shadow p-4 lg:absolute">
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400">Location</span>
                  <span className="font-semibold text-gray-800 text-lg lg:text-xl">
                    Barcelona, Spain
                  </span>
                </div>
                <div className="h-8 w-px bg-gray-200" />
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400">When</span>
                  <div className="flex items-center gap-2 text-gray-800 font-semibold">
                    <span className="text-lg lg:text-xl">
                      Select Move-in Date
                    </span>
                    <Image
                      src="/icons/date.svg"
                      alt="Date"
                      width={16}
                      height={16}
                    />
                  </div>
                </div>
                <div className="h-8 w-px bg-gray-200" />
                <Button className="h-10" variant="primary">
                  Browse Properties
                </Button>
              </div>
            </TabsContent>
            <TabsContent value="buy">Buy</TabsContent>

            <TabsContent value="sell">Sell</TabsContent>
          </Tabs>
        </div>
        <div className="flex flex-col items-center justify-center w-full border-l-2 border-primary-foreground px-4 mt-16 lg:mt-0">
          <div className="flex flex-col items-center justify-center w-full bg-[url('/assets/bg-home.png')] bg-center bg-cover">
            <div className="flex w-full justify-center lg:justify-start">
              <PropertyCard
                image="/assets/house.png"
                price="$2,700"
                period="/month"
                title="Beverly Springfield"
                address="2821 Lake Sevilla, Palm Harbor, TX"
                beds={4}
                baths={2}
                area="6x7.5 m²"
                imageHeight="h-48"
                className="mt-22 w-70"
              />
            </div>

            <div className="flex flex-col justify-center items-center lg:items-end lg:justify-end w-full lg:pr-24 pr-0">
              <PropertyCard
                image="/assets/house-tarpon.png"
                price="$1,600"
                period="/month"
                title="Tarpon Bay"
                address="Palm Harbor, TX"
                beds={4}
                baths={2}
                area="6x7.5 m²"
                imageHeight="h-32"
                className="mt-12 lg:mt-0 border-primary w-70 lg:w-50"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
