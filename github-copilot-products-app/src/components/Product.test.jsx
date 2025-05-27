import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import Product from "./Product";

describe("Product", () => {
  const defaultProps = {
    name: "Test Product",
    price: "10.00",
    description: "Test description",
    onAddToCart: vi.fn(),
  };

  it("renders product name, price, and description", () => {
    render(<Product {...defaultProps} />);
    expect(screen.getByText("Test Product")).toBeInTheDocument();
    expect(screen.getByText("$10.00")).toBeInTheDocument();
    expect(screen.getByText("Test description")).toBeInTheDocument();
  });

  it("calls onAddToCart when Add To Cart is clicked", () => {
    render(<Product {...defaultProps} />);
    fireEvent.click(screen.getByText("Add To Cart"));
    expect(defaultProps.onAddToCart).toHaveBeenCalled();
  });

  it("flips to show description and back", () => {
    render(<Product {...defaultProps} />);
    fireEvent.click(screen.getByText("View Description"));
    expect(screen.getByText("This is the Product Description")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Go Back"));
    expect(screen.getByText("Test Product")).toBeInTheDocument();
  });
});
