import qrcode from "qrcode-terminal";

const isValidUrl = (str) => {
    try {
        new URL(str);
        return true;
    } catch (e) {
        return false;
    }
};

const callback = (qrcode) => {
    console.log(qrcode);
    console.log("");
    console.log("QRコードの生成が完了しました。");
}

const main = () => {
    const url = process.argv[2];

    if (!url) {
        console.error("エラー：URLを指定してください。");
        console.log("使用方法： node index.js <URL>");
        console.log("例： node index.js https://www.google.com");
        process.exit(1);
    }

    if (!isValidUrl(url)) {
        console.error("エラー：有効なURLを指定してください。");
        console.log("例： node index.js https://www.google.com");
        process.exit(1);
    }

    console.log(`QRコードを生成中... URL: ${url}`);
    console.log("");

    qrcode.generate(url, { small: true }, callback);
};

main();