"use strict";

(() => {
  const STORAGE_KEY = "kakeibo.entries";
  const form = document.querySelector("form");
  const dateInput = document.getElementById("date");
  const itemInput = document.getElementById("item");
  const typeInput = document.getElementById("type");
  const amountInput = document.getElementById("amount");
  const list = document.getElementById("entries-list");
  const incomeTotal = document.getElementById("income-total");
  const expenseTotal = document.getElementById("expense-total");
  const balanceTotal = document.getElementById("balance-total");
  const status = document.getElementById("status-message");
  const numberFormat = new Intl.NumberFormat("ja-JP");
  let entries = [];
  let canSave = false;

  function isValidDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }
    const date = new Date(`${value}T00:00:00Z`);
    return Number.isFinite(date.getTime()) &&
      date.toISOString().slice(0, 10) === value && !value.startsWith("0000");
  }

  function isValidEntry(entry) {
    return entry !== null && typeof entry === "object" &&
      typeof entry.id === "string" && entry.id.length > 0 &&
      isValidDate(entry.date) &&
      typeof entry.item === "string" && entry.item.trim().length > 0 &&
      (entry.type === "income" || entry.type === "expense") &&
      Number.isSafeInteger(entry.amount) && entry.amount >= 1;
  }

  function calculateTotals(data) {
    let income = 0;
    let expense = 0;
    for (const entry of data) {
      if (entry.type === "income") {
        income += entry.amount;
      } else {
        expense += entry.amount;
      }
      if (!Number.isSafeInteger(income) || !Number.isSafeInteger(expense)) {
        throw new Error("合計金額が扱える範囲を超えています。");
      }
    }
    return { income, expense, balance: income - expense };
  }

  function readEntries() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) return [];
    const data = JSON.parse(stored);
    if (!Array.isArray(data) || !data.every(isValidEntry) ||
        new Set(data.map((entry) => entry.id)).size !== data.length) {
      throw new Error("保存データの形式が正しくありません。");
    }
    calculateTotals(data);
    return data;
  }

  function render() {
    const totals = calculateTotals(entries);
    const rows = document.createDocumentFragment();

    if (entries.length === 0) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 4;
      cell.textContent = "登録されたデータはありません。";
      row.append(cell);
      rows.append(row);
    } else {
      for (const entry of entries) {
        const row = document.createElement("tr");
        const values = [
          entry.date,
          entry.item,
          entry.type === "income" ? "収入" : "支出",
          `${numberFormat.format(entry.amount)}円`,
        ];
        for (const value of values) {
          const cell = document.createElement("td");
          // 入力された品目をHTMLとして解釈せず、文字として表示する。
          cell.textContent = value;
          row.append(cell);
        }
        rows.append(row);
      }
    }

    list.replaceChildren(rows);
    incomeTotal.textContent = `${numberFormat.format(totals.income)}円`;
    expenseTotal.textContent = `${numberFormat.format(totals.expense)}円`;
    balanceTotal.textContent = `${numberFormat.format(totals.balance)}円`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!canSave || !form.reportValidity()) return;

    const entry = {
      id: crypto.randomUUID(),
      date: dateInput.value,
      item: itemInput.value.trim(),
      type: typeInput.value,
      amount: Number(amountInput.value),
    };

    if (!isValidEntry(entry)) {
      status.textContent = "入力内容を確認してください。品目は空白以外を入力し、金額は1円以上の安全に扱える整数にしてください。日付は西暦4桁で指定してください。";
      return;
    }

    let nextEntries;
    try {
      // 別タブで追加されたデータも、保存する直前に読み直す。
      nextEntries = [...readEntries(), entry];
      calculateTotals(nextEntries);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEntries));
    } catch {
      status.textContent = "データを保存できませんでした。保存領域の空き容量・ブラウザーの保存設定・保存データを確認してください。入力内容は残しています。";
      return;
    }

    // 保存に成功してから表示を更新し、入力欄をリセットする。
    entries = nextEntries;
    render();
    form.reset();
    dateInput.focus();
    status.textContent = "データを追加して、このブラウザーに保存しました。";
  });

  try {
    entries = readEntries();
    canSave = true;
    render();
  } catch {
    status.textContent = "保存データを読み込めませんでした。ブラウザーの保存設定や保存データを確認してください。既存データの上書きを防ぐため、追加を停止しています。";
    form.querySelector('button[type="submit"]').disabled = true;
  }
})();
