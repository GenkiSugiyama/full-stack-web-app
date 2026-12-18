const args = process.argv.slice(2);

if (args.length !== 2) {
    console.error("使用方法： node index.js <数値1> <数値2>");
    console.error("例： node index.js 10 20");
    process.exit(1);
}

const num1 = parseFloat(args[0]);
const num2 = parseFloat(args[1]);

if (isNaN(num1) || isNaN(num2)) {
    console.error("エラー：両方の引数が有効な数値である必要があります。");
    console.error(`入力された値： "${args[0]}", "${args[1]}"`);
    process.exit(1);
}

const sum = num1 + num2;
console.log(`${num1} + ${num2} = ${sum}`);