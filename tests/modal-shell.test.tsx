import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ModalShell } from "@/components/modal-shell";

const router = vi.hoisted(() => ({ back: vi.fn(), push: vi.fn() }));

vi.mock("next/navigation", () => ({ useRouter: () => router }));

function renderShell() {
  return render(
    <ModalShell>
      <h2 id="photo-modal-title">Pieza de prueba</h2>
      <p id="photo-modal-summary">Resumen de prueba</p>
    </ModalShell>,
  );
}

beforeEach(() => {
  router.back.mockReset();
  router.push.mockReset();
  window.history.pushState({}, "", "/photos/pieza");
});

afterEach(() => {
  window.history.replaceState({}, "", "/");
});

describe("ModalShell", () => {
  it("opens a native dialog with the expected labels and closes with the button", () => {
    renderShell();

    const dialog = screen.getByRole("dialog", { name: "Pieza de prueba" });
    expect(dialog).toHaveAttribute("open");

    fireEvent.click(screen.getByRole("button", { name: "Cerrar vista rápida" }));
    expect(router.back).toHaveBeenCalledTimes(1);
  });

  it("closes on cancel (Escape) and on backdrop click", () => {
    const first = renderShell();
    fireEvent(
      screen.getByRole("dialog", { name: "Pieza de prueba" }),
      new Event("cancel", { cancelable: true }),
    );
    expect(router.back).toHaveBeenCalledTimes(1);
    first.unmount();

    renderShell();
    fireEvent.click(screen.getByRole("dialog", { name: "Pieza de prueba" }));
    expect(router.back).toHaveBeenCalledTimes(2);
  });

  it("does not close when clicking the content", () => {
    renderShell();
    fireEvent.click(screen.getByText("Resumen de prueba"));
    expect(router.back).not.toHaveBeenCalled();
  });
});
