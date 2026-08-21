const yargs = require('yargs');
const {hideBin} = require('yargs/helpers');
const fs = require('fs');
const readline = require('node:readline');

const args = yargs(hideBin(process.argv))
    .option('path', {
        alias: 'p',
        type: 'string',
        demandOption: true
    })
    .argv

const filePath = args.path;

if (!fs.existsSync(filePath)) {
    console.error(`Файл не найден.`);
    process.exit(1);
}

console.log(filePath);

let wins = 0;
let totalGames = 0;

const r1 = readline.createInterface({input: createReadStream(filePath)});
r1.on('line', (line) => {
    if (line.trim() === '') return ;
    totalGames++;
    if (line.includes('победа')) wins++;
});
r1.on('close', () => {
    if (totalGames === 0) {
        console.log('Файл пуст');
        return;
    }
    console.log(`TotalGames: ${totalGames}, wins: ${wins}, loses: ${totalGames-wins}, percent of wins: ${(wins/totalGames) * 100}%`)
})
