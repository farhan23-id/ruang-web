import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../../tests/utils/render";
import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("menampilkan tombol dengan teksnya", () => {
    renderWithProviders(<Button>Beli</Button>);

    const button = screen.getByRole("button", { name: "Beli" });

    expect(button).toBeInTheDocument();
  });
});
