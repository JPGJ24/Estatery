import React from "react";
import { render, screen } from "@testing-library/react";
import Home from "./page";

describe("Home page", () => {
  it("should render the HeroSection and FeaturedProperties components", () => {
    render(<Home />);
    expect(screen.getByTestId("hero-section")).toBeInTheDocument();
    expect(screen.getByTestId("featured-properties")).toBeInTheDocument();
  });
});
