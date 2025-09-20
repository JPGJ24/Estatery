"use client";
import React from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const FeaturedProperties = () => {
  return (
    <section
      className="flex items-center justify-center"
      data-testid="featured-properties"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center justify-center py-12 max-w-7xl">
        <div className="relative">
          <div className="rounded-xl overflow-hidden  flex justify-center lg:justify-start">
            <Image
              src="/assets/featured-property.png"
              alt="House"
              width={600}
              height={400}
              className="object-cover"
            />
          </div>

          <Card className="absolute -top-8 left-0 w-full sm:w-auto sm:left-50 lg:-left-16  shadow-lg border border-primary-foreground">
            <CardContent className="flex items-start gap-3 p-4">
              <div className="p-2">
                <Image
                  src="/assets/play.png"
                  alt="House"
                  width={50}
                  height={50}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center mt-2">
                <p className="font-semibold text-xl text-muted">
                  Virtual home tour
                </p>
                <p className="text-sm text-gray-500">
                  We provide you with virtual tour
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="absolute -bottom-8 left-0 w-full  sm:left-50 lg:left-32  flex sm:w-[320px] items-start rounded-2xl shadow-lg border border-primary-foreground">
            <CardContent className="flex flex-col p-4">
              <h3 className="text-xl font-semibold text-muted">
                Find the best deal
              </h3>
              <p className="text-sm text-muted-foreground">
                Browse thousands of properties
              </p>
            </CardContent>
            <div className="absolute -top-7 right-4 flex h-16 w-16 items-center justify-center">
              <Image
                src="/assets/check-icon-house.png"
                alt="House"
                width={64}
                height={64}
                className="object-cover"
              />
            </div>
          </Card>
        </div>

        <div className="flex flex-col items-center justify-center mt-12 lg:mt-0">
          <div className="flex flex-col gap-6 w-2/3">
            <Tabs defaultValue="tenants" className="w-fit">
              <TabsList className="bg-gray-100 border border-primary-foreground rounded-lg p-1">
                <TabsTrigger
                  value="tenants"
                  className="data-[state=active]:bg-white data-[state=active]:text-primary px-4 py-2 rounded-md text-xl font-semibold"
                >
                  For tenants
                </TabsTrigger>
                <TabsTrigger
                  value="landlords"
                  className="data-[state=active]:bg-white data-[state=active]:text-primary px-4 py-2 rounded-md text-xl"
                >
                  For landlords
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <h1 className="text-3xl md:text-4xl font-bold leading-snug text-gray-900">
              We make it easy for tenants and landlords.
            </h1>
            <p className="text-gray-500 text-lg max-w-md">
              Whether it’s selling your current home, getting financing, or
              buying a new home, we make it easy and efficient. The best part?
              You’ll save a bunch of money and time with our services.
            </p>

            <Button variant="primary" className="sm:w-[40%]" size="lg">
              See more <ChevronRight className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
