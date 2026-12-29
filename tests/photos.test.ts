import { describe, expect, it } from "vitest";
import { getPhoto, getPhotoNeighbors, photos } from "@/lib/photos";

describe("photos data", () => {
  it("contains six unique pieces", () => {
    expect(photos).toHaveLength(6);
    expect(new Set(photos.map((photo) => photo.slug)).size).toBe(photos.length);
  });

  it("finds a photo by slug", () => {
    expect(getPhoto("umbral-cromatico")?.title).toBe("Umbral cromático");
    expect(getPhoto("no-existe")).toBeUndefined();
  });

  it("returns neighbors and wraps around the collection", () => {
    const first = getPhotoNeighbors("umbral-cromatico");
    expect(first.previous.slug).toBe(photos.at(-1)?.slug);
    expect(first.next.slug).toBe("marea-de-silencio");

    const last = getPhotoNeighbors(photos.at(-1)?.slug ?? "");
    expect(last.previous.slug).toBe("prisma-nocturno");
    expect(last.next.slug).toBe("umbral-cromatico");
  });

  it("throws for unknown slugs when asking for neighbors", () => {
    expect(() => getPhotoNeighbors("no-existe")).toThrow("Pieza desconocida");
  });
});
