const { useState, useMemo } = React;

const currencies = {
  USD: 1,
  EUR: 0.94,
  GBP: 0.78,
  JPY: 162,
  IDR: 18145,
};

function SelectCurrency({ id, name, value, onChange }) {
  return (
    <select
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      className="border-s currency"
    >
      {Object.keys(currencies).map((currency) => (
        <option key={currency} value={currency}>
          {currency}
        </option>
      ))}
    </select>
  );
}

export function CurrencyConverter() {
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("IDR");
  const [amount, setAmount] = useState("1");

  const fromCurrencyRates = useMemo(() => {
    const fromRate = currencies[fromCurrency];
    const table = {};
    for (const [currency, rate] of Object.entries(currencies)) {
      table[currency] = rate / fromRate;
    }
    return table;
  }, [fromCurrency]);
  const toRate = fromCurrencyRates[toCurrency];
  const result = toRate * Number(amount);
  const resultStr = `${Number(amount)} ${fromCurrency} = ${result.toFixed(2)} ${toCurrency}`;

  return (
    <main className="stack border-m">
      <h1>Currency Converter</h1>
      <div className="input-container">
        <label htmlFor="from-currency">From:</label>
        <SelectCurrency
          id="from-currency"
          name="from-currency"
          value={fromCurrency}
          onChange={(e) => setFromCurrency(e.target.value)}
        />
        <label htmlFor="to-currency">To:</label>
        <SelectCurrency
          id="to-currency"
          name="to-currency"
          value={toCurrency}
          onChange={(e) => setToCurrency(e.target.value)}
        />
        <label htmlFor="amount">Amount:</label>
        <input
          id="amount"
          name="amount"
          type="number"
          className="border-s"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
      <output
        id="result"
        htmlFor="from-currency to-currency amount"
        className="border-m"
      >
        {resultStr}
      </output>
    </main>
  );
}
