import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PhotoActions } from "@/components/photo-actions";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("PhotoActions", () => {
  it("toggles the like button with aria-pressed", () => {
    render(<PhotoActions />);
    const like = screen.getByRole("button", { name: "Me gusta" });
    expect(like).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(like);
    expect(like).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(like);
    expect(like).toHaveAttribute("aria-pressed", "false");
  });

  it("copies the current URL and announces success", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<PhotoActions />);
    fireEvent.click(screen.getByRole("button", { name: "Copiar enlace" }));

    expect(writeText).toHaveBeenCalledWith(window.location.href);
    expect(await screen.findByText("Enlace copiado al portapapeles")).toBeInTheDocument();
  });

  it("announces an error when clipboard access fails", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
      configurable: true,
    });

    render(<PhotoActions />);
    fireEvent.click(screen.getByRole("button", { name: "Copiar enlace" }));

    expect(await screen.findByText("No se pudo copiar el enlace")).toBeInTheDocument();
  });
});
