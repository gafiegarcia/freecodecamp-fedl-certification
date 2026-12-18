## Review: Currency Converter

All tests pass. Here is what's worth learning from it, in order of importance.

### What you did well

- **`currencies` is declared outside the component** (`index.jsx:3`). It isn't recreated every render, and it can't change, so the memo doesn't need it in its deps. Dependency arrays only need values from **inside the component** (props, state, variables declared in the component body). Defining the rates table _inside_ the component is a common mistake: it then technically belongs in the deps array, and if you leave it out, the linter warns about it.
- **Calculated values aren't stored in state.** `toRate`, `result` and `resultStr` (`:42-44`) are calculated during render. Only the three real user inputs are state.
- **`${Number(amount)}`** in the output string (`:44`) cleans up the display: `""` becomes `0` and `"007"` becomes `7`, while the input still shows exactly what was typed.
- **Semantic HTML:** labels with `htmlFor`, and `<output for="…">` listing the IDs that produce its value. A bonus: browsers map `<output>` to `role="status"`, so many screen readers announce the result when it changes.

### Worth fixing

**1. Negative amounts** (`index.jsx:65-72`)
Type `-5` and you get `-5 USD = -4.70 EUR`. Converting a negative amount of money doesn't make sense. `min="0"` is the HTML part of the fix:

```jsx
<input type="number" min="0" … />
```

But `min` only limits the spinner arrows and marks the input `:invalid`. You can still **type** `-5`, and `e.target.value` will be `"-5"`. Decide what _your_ converter should do in that case: show nothing, or show a message? Then handle it in the render logic, where `result` is calculated.

**2. The `h1` may lose its size in other browsers** (`styles.css:164`, `:230`)
`progress()` is very new CSS. When I last had reliable information (mid-2026), only Chromium supported it. Check caniuse for its current state. In a browser without it:

1. `--fluid-480-1024` holds an invalid value.
2. The `calc()` for the `h1` `font-size` is then _invalid at computed-value time_.
3. The property falls back to `unset`, which for `font-size` means **inherit**. Your `h1` becomes body-sized (16px), because the browser's default `2em` already lost in the cascade.

The body's font size isn't affected, because `--base-min` equals `--base-max`. Try it: open the page in Safari and see what the heading looks like. Then decide on a fallback. One option is to write a plain `font-size` declaration before the `calc()` one.

(Everything else that's new, like `appearance: base-select` and `::picker-icon`, degrades gracefully. Other browsers ignore those lines and show a normal select.)

### Style preferences (optional)

- **`SelectCurrency` reads the module-level `currencies` directly** (`:20`). That's fine at this size. Passing the list in as a prop (`options={Object.keys(currencies)}`) would make the component reusable and show where its data comes from, but nothing forces you to do it here.
- **The `name` attributes** (`:52, :59, :67`) only do something when a `<form>` is submitted, and you have no form. They're harmless, just unused.

### Look ahead

- **Thousands separators:** `18145.00 IDR` would read better as `18,145.00 IDR`. `Intl.NumberFormat` does that, _and_ it knows each currency's conventions. Watch out, though: the tests' regex `\d+\.\d{2}` doesn't allow commas, so this would only work outside fCC.
- **Is `useMemo` worth it here?** Honestly, no. Five divisions cost less than the memo's bookkeeping. The Performance section coming up next covers how to _measure_ before you memoize. Your project is a good example to come back to after that.

---

I'd start with **#1**. It's a small logic decision: what should the converter show for a negative amount? Tell me what you'd like it to do, and then we'll move to the CSS fallback.
