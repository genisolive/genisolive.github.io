// Obre la web d'un client a l'ordinador:   node veure.js exemple
const http = require("http"), fs = require("fs"), path = require("path");
const arrel = path.join(__dirname, "clients", path.basename(process.argv[2] || ""), "web");
if (!process.argv[2] || !fs.existsSync(arrel)) { console.log("Primer crea la web:  node crear.js NOM"); process.exit(1); }
const TIPUS = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
const port = Number(process.argv[3]) || 8080;
http.createServer((pet, res) => {
  let fitxer;
  try { fitxer = path.join(arrel, decodeURIComponent(new URL(pet.url, "http://x").pathname)); } catch (e) { res.writeHead(400).end(); return; }
  if (!fitxer.startsWith(arrel)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(fitxer) && fs.statSync(fitxer).isDirectory()) fitxer = path.join(fitxer, "index.html");
  if (!fs.existsSync(fitxer)) { res.writeHead(404).end("No hi és"); return; }
  res.writeHead(200, { "content-type": TIPUS[path.extname(fitxer)] || "application/octet-stream" });
  fs.createReadStream(fitxer).pipe(res);
}).on("error", (e) => {
  console.log(e.code === "EADDRINUSE" ? `El port ${port} és ocupat. Prova:  node veure.js ${process.argv[2]} ${port + 1}` : e.message);
  process.exit(1);
}).listen(port, "127.0.0.1", () => console.log(`Obre  http://localhost:${port}  al navegador. Per parar: Ctrl + C`));
