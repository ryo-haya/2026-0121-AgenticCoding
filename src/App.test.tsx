import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { App } from "./App";

describe("App", () => {
  it("renders the hanoi game title", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: "🗼 ハノイの塔",
      }),
    ).toBeInTheDocument();
  });

  it("displays the game board with reset button", async () => {
    render(<App />);

    expect(
      screen.getByRole("button", { name: /もう一度/i }),
    ).toBeInTheDocument();
    
    expect(
      screen.getByText(/移動回数：/, { exact: false }),
    ).toBeInTheDocument();
  });
});
