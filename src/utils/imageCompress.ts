export interface CompressedImageResult {
  dataUrl: string;
  hiResDataUrl?: string;
  width: number;
  height: number;
  kb: number;
}

/**
 * Compresses an uploaded image file client-side to lightweight WebP (or JPEG fallback)
 * so custom designs load quickly and fit comfortably inside localStorage.
 */
export async function compressImageFile(
  file: File,
  options: { maxWidth?: number; quality?: number } = {}
): Promise<CompressedImageResult> {
  const { maxWidth = 960, quality = 0.84 } = options;

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not decode the selected image file.'));
      el.src = objectUrl;
    });

    const scale = img.width > maxWidth ? maxWidth / img.width : 1;
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas rendering context is unavailable.');
    }

    ctx.drawImage(img, 0, 0, width, height);

    let dataUrl = canvas.toDataURL('image/webp', quality);
    if (!dataUrl.startsWith('data:image/webp')) {
      dataUrl = canvas.toDataURL('image/jpeg', quality);
    }

    // Re-encode at lower quality if still heavy (> 260 KB)
    if (dataUrl.length > 350_000) {
      dataUrl = canvas.toDataURL('image/webp', 0.68);
    }

    const kb = Math.round((dataUrl.length * 3) / 4 / 1024);

    return {
      dataUrl,
      width,
      height,
      kb,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
