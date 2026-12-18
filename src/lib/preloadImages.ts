
const imageCache = new Map<string, Promise<HTMLImageElement>>();

export function preloadImages(urls: string[]): Promise<HTMLImageElement[]> {
  return Promise.all(
    urls.map((url) => {
      const cached = imageCache.get(url);
      if (cached) return cached;

      const promise = new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.decoding = "async";

        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error(`Failed to load: ${url}`));

        image.src = url;

        if (image.complete && image.naturalWidth > 0) {
          resolve(image);
        }
      });

      imageCache.set(url, promise);
      return promise;
    })
  );
}

export function getPreloadedImage(url: string) {
  return imageCache.get(url);
}
