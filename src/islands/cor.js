// Escolhe tinta clara ou escura para texto sobre uma cor.
export function tintaSobre(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const luz = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luz > 0.33 ? '#141414' : '#f6f4ef';
}

export function tingir(hex, forca = 16, base = '#1a1a19') {
  return `color-mix(in oklab, ${hex} ${forca}%, ${base})`;
}
