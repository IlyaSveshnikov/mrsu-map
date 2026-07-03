/**
 * Синхронизирует SVG-планы этажей из assets/floors/floorN.svg
 * в строковые константы floorN внутри data/floors.ts.
 *
 * Рабочий процесс: правите план этажа в assets/floors/floorN.svg
 * (например, добавляете аудиториям id с номером), затем запускаете:
 *   node scripts/sync-floors.js
 * После этого приложение увидит обновлённые планы.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const FLOORS_TS = path.join(ROOT, 'data', 'floors.ts');
const ASSETS_DIR = path.join(ROOT, 'assets', 'floors');
const FLOOR_COUNT = 9;

let source = fs.readFileSync(FLOORS_TS, 'utf8');
let changed = 0;

for (let n = 1; n <= FLOOR_COUNT; n++) {
  const svgPath = path.join(ASSETS_DIR, `floor${n}.svg`);
  if (!fs.existsSync(svgPath)) {
    console.log(`floor${n}: пропущен (нет ${path.relative(ROOT, svgPath)})`);
    continue;
  }

  const svg = fs.readFileSync(svgPath, 'utf8').trim();
  if (svg.includes('`') || svg.includes('${') || svg.includes('\\')) {
    throw new Error(
      `floor${n}: SVG содержит символы, небезопасные для шаблонной строки (\` , \${ или \\).`
    );
  }

  // SVG не содержит обратных кавычек, поэтому первая `; корректно завершает константу.
  const re = new RegExp('const floor' + n + ' = `[\\s\\S]*?`;');
  if (!re.test(source)) {
    console.log(`floor${n}: не найдена константа в data/floors.ts — пропущен`);
    continue;
  }

  const replacement = 'const floor' + n + ' = `' + svg + '`;';
  const next = source.replace(re, () => replacement);
  if (next !== source) {
    changed++;
    console.log(`floor${n}: обновлён`);
  } else {
    console.log(`floor${n}: без изменений`);
  }
  source = next;
}

fs.writeFileSync(FLOORS_TS, source, 'utf8');
console.log(`\nГотово. Обновлено этажей: ${changed}.`);
