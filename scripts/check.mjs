import { existsSync, readFileSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const requiredFiles = [
  "index.html",
  "styles.css",
  "script.js",
  "README.md",
  ".github/workflows/ci.yml",
  "imagens/fundo.jpg",
  "imagens/img1.png",
  "imagens/img2.png",
  "imagens/img3.png",
  "imagens/logo.png",
  "imagens/thumb1.png",
  "imagens/thumb2.png",
  "imagens/thumb3.png",
];

const errors = [];

for (const file of requiredFiles) {
  if (!existsSync(join(root, file))) {
    errors.push(`Arquivo obrigatório ausente: ${file}`);
  }
}

function readText(file) {
  return readFileSync(join(root, file), "utf8");
}

function isExternal(reference) {
  return /^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(reference);
}

function cleanReference(reference) {
  return reference.split("#")[0].split("?")[0];
}

function checkLocalReference(reference, source) {
  const cleaned = cleanReference(reference.trim());

  if (!cleaned || cleaned.startsWith("#") || cleaned.startsWith("data:")) {
    return;
  }

  if (isExternal(cleaned)) {
    errors.push(`Referência externa não permitida em ${source}: ${reference}`);
    return;
  }

  const localPath = normalize(join(root, decodeURIComponent(cleaned)));
  if (!localPath.startsWith(root) || !existsSync(localPath)) {
    errors.push(`Referência local quebrada em ${source}: ${reference}`);
  }
}

const html = readText("index.html");
const css = readText("styles.css");
const readme = readText("README.md");

for (const match of html.matchAll(/\b(?:src|href|data-image)\s*=\s*["']([^"']+)["']/gi)) {
  checkLocalReference(match[1], "index.html");
}

for (const match of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
  checkLocalReference(match[1], "styles.css");
}

const forbiddenTerms = ["botpress", "bpcontent"];
for (const term of forbiddenTerms) {
  if (html.toLowerCase().includes(term)) {
    errors.push(`Dependência externa removida voltou ao index.html: ${term}`);
  }
}

const requiredHtmlFragments = [
  '<html lang="pt-BR">',
  '<main id="conteudo"',
  'aria-pressed="true"',
  'aria-live="polite"',
  "sem afiliação com a marca",
];

for (const fragment of requiredHtmlFragments) {
  if (!html.includes(fragment)) {
    errors.push(`Trecho obrigatório ausente no index.html: ${fragment}`);
  }
}

if (!readme.includes("não possui afiliação")) {
  errors.push("README sem aviso de ausência de afiliação.");
}

if (errors.length > 0) {
  console.error("Checagens falharam:");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log("Checagens concluídas: arquivos, referências locais e avisos obrigatórios estão OK.");
