// finance-core.js — lógica pura do MVP (testável em Node e no browser)
(function (global) {
  const KEYWORDS = [
    [/mercado|supermercado|padaria|feira/, 'Alimentação'],
    [/uber|ônibus|metrô|combustível|gasolina|estacionamento/, 'Transporte'],
    [/aluguel|condomínio|luz|água|internet|telefone/, 'Moradia'],
    [/farmácia|médico|plano de saúde/, 'Saúde'],
    [/salário|salario|freela|pagamento recebido/, 'Receita'],
    [/curso|livro|escola/, 'Educação'],
  ];
  function classify(text) {
    const t = String(text).toLowerCase();
    for (const [re, cat] of KEYWORDS) if (re.test(t)) return cat;
    return 'Outros';
  }
  function parseMessage(text) {
    const t = String(text).toLowerCase();
    const amountMatch = t.replace(/\./g, '').match(/(\d+(?:,\d+)?)/);
    if (!amountMatch) return { type: 'unknown' };
    const amount = parseFloat(amountMatch[1].replace(',', '.'));
    if (/(meta|guardar|economizar|reserva)/.test(t)) {
      return { type: 'goal', amount, label: text, category: 'Meta' };
    }
    if (/(recebi|recebimento|salário|salario|entrou)/.test(t)) {
      return { type: 'income', amount, label: text, category: 'Receita' };
    }
    return { type: 'expense', amount, label: text, category: classify(t) };
  }
  function summarize(transactions) {
    let income = 0, expense = 0;
    const byCategory = {};
    for (const tx of transactions) {
      if (tx.type === 'income') income += tx.amount;
      else if (tx.type === 'expense') {
        expense += tx.amount;
        byCategory[tx.category] = (byCategory[tx.category] || 0) + tx.amount;
      }
    }
    const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0] || null;
    return { income, expense, balance: income - expense, byCategory, topCategory };
  }
  function goalProgress(goal, saved) {
    if (!goal || goal <= 0) return 0;
    return Math.min(100, Math.round((saved / goal) * 100));
  }
  const api = { classify, parseMessage, summarize, goalProgress };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.FinanceCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
