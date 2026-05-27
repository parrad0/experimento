import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Home from "../src/app/page";

describe("Home Page", () => {
  it("renders the Hello World heading", () => {
    render(<Home />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Hello World!");
  });

  it("renders the welcome message", () => {
    render(<Home />);
    const paragraph = screen.getByText(/Welcome to your Next.js application/i);
    expect(paragraph).toBeInTheDocument();
  });
});
