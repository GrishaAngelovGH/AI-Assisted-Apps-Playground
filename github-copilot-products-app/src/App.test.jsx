import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it('should renders App component correctly', () => {
    const { asFragment } = render(<App />);
    expect(asFragment()).toMatchSnapshot();
  });

  it("shows notification when Add To Cart is clicked", async () => {
    render(<App />);
    fireEvent.click(screen.getAllByText("Add To Cart")[0]);
    expect(screen.getByText("Successfully added to cart!")).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText("Successfully added to cart!").parentElement).toHaveClass("translate-y-32");
    }, { timeout: 7000 });
  }, 8000);
});
