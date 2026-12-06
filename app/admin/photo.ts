'use client';

const MAX_EDGE = 2400;
const QUALITY = 0.85;

/**
 * Shrinks a photo in the browser before it is uploaded. Phone photos are often
 * 5–12 MB (and sometimes HEIC, which browsers other than Safari can't show);
 * this turns them into a JPEG of a few hundred KB that every browser can show,
 * and keeps uploads under the host's request limit.
 */
export async function preparePhoto(file: File): Promise<File> {
  if (file.type === 'image/gif') return file; // keep animation

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new Error(
      'This photo could not be opened. Please choose a JPG or PNG photo instead. (On an iPhone, try sharing the photo to yourself by email first.)',
    );
  }

  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size < 1.5 * 1024 * 1024 && /jpe?g|png|webp/.test(file.type)) {
    bitmap.close();
    return file;
  }

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext('2d');
  if (!context) return file;
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', QUALITY));
  if (!blob) return file;

  const name = file.name.replace(/\.[^.]+$/, '') + '.jpg';
  return new File([blob], name, { type: 'image/jpeg' });
}

/** Puts a prepared file back into a file input so the form submits it. */
export function setInputFile(input: HTMLInputElement, file: File) {
  const transfer = new DataTransfer();
  transfer.items.add(file);
  input.files = transfer.files;
}
