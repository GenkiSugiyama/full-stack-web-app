import qrcode from "qrcode-terminal";

const isValidUrl = (str: string): boolean => {
    try {
        new URL(str);
        return true;
    } catch (_) {
        return false;
    }
};

const callback = (qrcode: string): void => {
    console.log(qrcode);
    console.log("");
    console.log("QRコードの生成が完了しました。");
}

const main = (): void => {
    const url = process.argv[2];

    if (!url) {
        console.error("エラー: URLが指定されていません。");
        console.log("使用方法: node index.js <URL>");
        console.log("例: node index.js https://example.com");
        process.exit(1);
    }

    if (!isValidUrl(url)) {
        console.error("エラー: 有効なURLが指定されていません。");
        process.exit(1);
    }

    console.log(`指定されたURL: ${url}`);
    console.log("QRコードを生成中...");

    qrcode.generate(url, { small: true }, callback)
};


main();