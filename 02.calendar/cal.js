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

  const firstDate = new Date(year, month - 1, 1);
  const firstDayOfWeek = firstDate.getDay();
  const lastDate = new Date(year, month, 0);
  const lastDay = lastDate.getDate();

  console.log(`1日の曜日番号: ${firstDayOfWeek}`);
  console.log(`今月の末日: ${lastDay}日`);
  console.log(`      ${month}月 ${year}`);
  console.log('日 月 火 水 木 金 土');
  process.stdout.write('   '.repeat(firstDayOfWeek));
  for (let day = 1; day <= lastDay; day++) {
    const dateStr = day.toString().padStart(2, ' ');
    process.stdout.write(`${dateStr} `);
    const currentDayOfWeek = new Date(year, month - 1, day).getDay();
    if (currentDayOfWeek === 6) {
      console.log('');
    }
  }
  console.log('\n');
}

main();
