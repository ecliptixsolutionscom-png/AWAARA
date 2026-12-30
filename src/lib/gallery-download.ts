import type { GalleryPhoto } from "@/data/gallery";

export const photoFilename = (photo: GalleryPhoto) =>
  `AWAARA-${photo.full.split("/").at(-2)}-${photo.id}.webp`;

export async function downloadSelectedPhotos(
  photos: GalleryPhoto[],
  albumSlug: string,
  signal: AbortSignal,
  onProgress: (done: number) => void,
) {
  const { zip } = await import("fflate");
  const files: Record<string, Uint8Array> = {};
  // Photos are already compressed; store them without recompressing.
  for (const [index, photo] of photos.entries()) {
    signal.throwIfAborted();
    const response = await fetch(photo.full, { signal });
    if (!response.ok || !response.headers.get("content-type")?.startsWith("image/"))
      throw new Error(`Could not download photograph ${photo.id}. Please try again.`);
    files[photoFilename(photo)] = new Uint8Array(await response.arrayBuffer());
    onProgress(index + 1);
  }
  const archive = await new Promise<Uint8Array>((resolve, reject) => {
    zip(files, { level: 0 }, (error, data) => (error ? reject(error) : resolve(data)));
  });
  signal.throwIfAborted();
  const url = URL.createObjectURL(new Blob([new Uint8Array(archive)], { type: "application/zip" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `AWAARA-${albumSlug}-selected.zip`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
