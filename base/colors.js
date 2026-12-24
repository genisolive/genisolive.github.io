// Tria els tons de la web a partir dels dos colors de la fitxa, de manera que tot es llegeixi bé
const aRGB = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const aHex = (v) => "#" + v.map((x) => Math.round(x).toString(16).padStart(2, "0")).join("");
const barreja = (a, b, part) => { const A = aRGB(a), B = aRGB(b); return aHex(A.map((x, i) => x + (B[i] - x) * part)); };
const llum = (c) => { const [r, g, b] = aRGB(c).map((x) => ((x /= 255) <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [llum(a), llum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const millor = (fons) => (contrast("#ffffff", fons) >= contrast("#1a1715", fons) ? "#ffffff" : "#1a1715");
function paleta({ principal, fons }) {
  const extrem = millor(fons);
  const tinta = extrem === "#ffffff" ? "#ffffff" : barreja("#1a1715", principal, 0.08);
  const caixa = barreja(fons, extrem, 0.06);                      // fons una mica diferent, per a les caixes
  const fins = (color, minim) => { let c = color, p = 0; while (Math.min(contrast(c, fons), contrast(c, caixa)) < minim && p < 1) c = barreja(color, extrem, (p += 0.05)); return c; };
  return { fons, tinta, caixa, principal, "sobre-principal": millor(principal), accent: fins(principal, 4.6), suau: fins(barreja(tinta, fons, 0.35), 4.6), vora: barreja(fons, tinta, 0.2), "vora-camp": fins(barreja(tinta, fons, 0.5), 3.1), error: fins("#c62828", 4.6) };
}
module.exports = { paleta, contrast, millor };
