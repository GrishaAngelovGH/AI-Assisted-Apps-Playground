import { render, screen } from "@testing-library/react";
import Notification from "./Notification";

describe("Notification", () => {
  it("renders message when show is true", () => {
    render(<Notification show={true} message="Success!" />);
    expect(screen.getByText("Success!")).toBeInTheDocument();
  });

  it("does not render message when show is false (hidden by transform)", () => {
    render(<Notification show={false} message="Hidden!" />);
    const notif = screen.getByText("Hidden!");
    expect(notif.parentElement.className).toMatch(/translate-y-32/);
  });
});
