const readFileMock = () => {
    return new Promise((resolve) => {
        console.log("【ファイル読み込み】ファイル読み込みを開始...");

        setTimeout(() => {
            const result = "Hello World!";
            console.log("【ファイル読み込み】ファイル読み込みが完了しました。");
            resolve(result);
        }, 4000);
    });
};

const main = async () => {
    const readFileResult = readFileMock();

    console.log("==============");
    console.log("ファイル読み込みの実施中に他の処理を実行...");
    for (let i = 0; i <= 5; i++) {
        console.log(`カウント： ${i}`);
        // await new Promise((resolve) => setTimeout(resolve, 500));
    }

    console.log("他の処理が完了しました。");
    console.log("==============");

    const result = await readFileResult;
    console.log("ファイル読み込みの結果");
    console.log(result);
}

main().catch(console.error);