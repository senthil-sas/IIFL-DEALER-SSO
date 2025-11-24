import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const packagePath = path.join(__dirname, 'package.json');
const packageJson = JSON.parse(readFileSync(packagePath, 'utf-8'));
const currentDate = new Date();
const formatDate = [currentDate.getDate().toString().padStart(2, '0'),(currentDate.getMonth() + 1).toString().padStart(2, '0'),currentDate.getFullYear()].join('-')
const formatTime = [currentDate.getHours().toString().padStart(2, '0'),currentDate.getMinutes().toString().padStart(2, '0'),currentDate.getSeconds().toString().padStart(2, '0')].join(':')
packageJson.buildtime = `${formatDate} ${formatTime}`;

let version = packageJson.buildversion;
const parts = version.split('.').map(Number);
parts[2] += 1; // Increment patch version
if (parts[2] >= 100) {
    parts[2] = 0;
    parts[1] += 1; // Optionally roll over to minor version
}
if (parts[1] >= 100) {
    parts[1] = 0;
    parts[0] += 1; // Optionally roll over to major version
}
// Pad patch version with leading zero if less than 10
const paddedPatch = parts[2].toString().padStart(2, '0');

packageJson.buildversion = `${parts[0]}.${parts[1]}.${paddedPatch}`;
// packageJson.buildversion = parts.join('.');

writeFileSync(packagePath, JSON.stringify(packageJson, null, 2));
