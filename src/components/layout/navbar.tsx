"use client";

import Image from "next/image";
import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <Image
                src="/assets/logo-estatery.png"
                alt="Logo"
                width={128}
                height={128}
                objectFit="contain"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
            >
              Rent
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
            >
              Buy
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
            >
              Sell
            </a>
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-indigo-600 transition-colors font-medium">
                Manage Property
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
            </div>
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-indigo-600 transition-colors font-medium">
                Resources
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
            </div>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="secondary">Login</Button>
            <Button variant="primary">Sign up</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <a
                href="#"
                className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              >
                Rent
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              >
                Buy
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              >
                Sell
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              >
                Manage Property
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              >
                Resources
              </a>
              <div className="pt-4 border-t border-gray-100 flex flex-col space-y-3">
                <Button variant="secondary">Login</Button>
                <Button variant="primary">Sign up</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
