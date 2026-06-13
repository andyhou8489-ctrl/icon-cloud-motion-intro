import fs from 'fs';
import path from 'path';

const project = process.argv[2] || process.cwd();
const configPath = process.argv[3] || path.join(project, 'config.json');
const htmlPath = path.join(project, 'index.html');

if (!fs.existsSync(configPath)) {
  console.error(`Missing config file: ${configPath}`);
  process.exit(2);
}
if (!fs.existsSync(htmlPath)) {
  console.error(`Missing index.html: ${htmlPath}`);
  process.exit(2);
}

const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const html = fs.readFileSync(htmlPath, 'utf8');
const replacement = `const EMBEDDED_CONFIG = ${JSON.stringify(config, null, 8)};`;
const next = html.replace(/const EMBEDDED_CONFIG = null;/, replacement);

if (next === html) {
  console.error('Could not find EMBEDDED_CONFIG placeholder in index.html');
  process.exit(1);
}

fs.writeFileSync(htmlPath, next);
console.log(`Embedded ${configPath} into ${htmlPath}`);
