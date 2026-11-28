import { readFileSync } from 'fs';
const routes = JSON.parse(readFileSync('./src/data/routeSeo.json', 'utf8'));
console.log(Object.keys(routes).join('\n'));
