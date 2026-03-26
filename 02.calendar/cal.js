#!/usr/bin/env node
import minimist from 'minimist';

function main() {
  const argv = minimist(process.argv.slice(2));

  const today = new Date();
  const year = argv.y ?? today.getFullYear();
  const month = argv.m ?? today.getMonth() + 1;

  console.log(`[判定結果] 年: ${year}, 月: ${month}`);

  if (month < 1 || month > 12) {
    console.error('月は1から12の間で指定してください。');
    process.exit(1);
  }
}

main();
