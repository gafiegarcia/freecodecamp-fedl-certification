# React Hooks Quick Refresher: useState, useEffect & useDebounce

Dec 3, 2026

## The big idea

A custom hook like `useDebounce` runs inside the component that calls it. Picture its lines pasted straight into that component.

- Every render is a fresh run of the component function, and each render has its own fixed values (a snapshot).
- Nothing waits or awaits. The hook returns right away on every render. The "delay" is a later re-render that brings a new value.

## Layer 1: setTimeout and clearTimeout

`setTimeout` runs immediately. It starts a timer and returns a ticket number (the timer ID).

```js
const handler = setTimeout(() => console.log("boom"), 5000);
clearTimeout(handler); // cancels timer #handler, "boom" never logs
```

- The arrow function inside runs later, when the timer goes off.
- `handler` holds only the ticket number, not the code.
- Clearing a timer that already fired does nothing, and it's harmless.

## Layer 2: useState

- **Initial value, first render only.** After that, `useState` ignores its argument and returns the stored value.
- **The setter re-renders the owner.** Calling it with a new value re-renders the component that owns the state, even if nothing uses that value.
- **Same value, no re-render.** `""` → `""` is skipped.
- **Each render is a snapshot.** The setter doesn't change the value you're holding. The new value appears in the next render.

```jsx
<button
  onClick={() => {
    setCount(count + 1);
    console.log(count); // still the OLD value (this render's snapshot)
  }}
>
  +
</button>
```

## Layer 3: useEffect

`useEffect(fn, deps)` doesn't run `fn` right away. It hands `fn` to React, which runs it **after** the render, once the screen has updated.

| Dependency array | The effect runs…                                          |
| ---------------- | --------------------------------------------------------- |
| none             | after every render                                        |
| `[]`             | after the first render only                               |
| `[a, b]`         | after the first render, then only when `a` or `b` changed |

The first render always runs the effect, because there's no previous value to compare with.

With `[count]`: load → `render 10`, `effect 10`. Change other state → `render 10` only. Change `count` → `render 11`, `effect 11`.

## Layer 4: The cleanup function

If an effect returns a function, that's its **cleanup function**. React keeps it and runs it in exactly two cases:

1. Right before the effect runs again (a later render where the dependencies changed).
2. When the component **unmounts** (is removed from the screen).

So every re-run is: **old cleanup → new effect.** Each cleanup belongs to the effect run that created it and remembers that render's values (a closure).

```jsx
useEffect(() => {
  console.log("effect", count);
  return () => console.log("cleanup", count);
}, [count]);
```

`count` going 10 → 11 logs `cleanup 10`, then `effect 11`.

## Layer 5: useDebounce, all together

`term` lags behind `input`, and catches up only after the user stops typing for 500 ms. Here's the hook pasted into a component:

```jsx
function SearchBox() {
  const [input, setInput] = useState("");

  // ↓ useDebounce, pasted in
  const [term, setTerm] = useState(input);

  useEffect(() => {
    const handler = setTimeout(() => {
      setTerm(input);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [input]);
  // ↑ end of pasted part

  return <input value={input} onChange={(e) => setInput(e.target.value)} />;
}
```

| When   | What happens                              | `input` | `term` | Timers                                                               |
| ------ | ----------------------------------------- | ------- | ------ | -------------------------------------------------------------------- |
| Load   | First render                              | `""`    | `""`   | Timer 1 starts                                                       |
| 0 ms   | Type "a" → re-render                      | `"a"`   | `""`   | Cleanup cancels Timer 1, Timer 2 starts                              |
| 200 ms | Type "b" → re-render                      | `"ab"`  | `""`   | Cleanup cancels Timer 2, Timer 3 starts                              |
| 700 ms | Timer 3 fires `setTerm("ab")` → re-render | `"ab"`  | `"ab"` | `input` unchanged: no effect run, old cleanup kept                   |
| Later  | Type again → re-render                    | new     | `"ab"` | Cleanup clears Timer 3 (already fired, does nothing), Timer 4 starts |

To act on the settled value, add a second effect: `useEffect(() => { /* fetch */ }, [term])`.

**Mapping back to the hook:** `input` = `value` (passed in), `term` = `debouncedValue` (returned), `[input]` = `[value, delay]`.

## Development mode (StrictMode)

In development, React runs some things twice to catch bugs. Production doesn't.

- **The component body runs twice on every render**, so `render` logs appear doubled.
- **On first load only**, React pretends to unmount and mount again: effect → cleanup → effect. The second run's cleanup is the one kept.
- **Why:** to check that your cleanup undoes your effect. A missing `clearTimeout` would leave an extra timer running.

## Self-check

Answer each one before peeking at the answers below.

1. `console.log(count)` sits in the component body, starting at `useState(10)`. You click + twice. What gets logged?
2. Same click, but the log is inside `onClick`, right after `setCount(count + 1)`. What does the first click log?
3. The effect has `[count]`. You change some other state. Does the effect run?
4. `count` goes from 10 to 11. What does `console.log("cleanup", count)` in the cleanup print?
5. In `useDebounce`, you never type. Timer 1 fires `setTerm("")`. Does the component re-render?
6. You delete the cleanup from `useDebounce` and type "Messi" fast. What happens?
7. You remove the dependency array from `useDebounce`. What breaks?

**Answers**

1. `10`, `11`, `12`. The body runs on every render.
2. `10`. Inside one render, `count` is a fixed snapshot.
3. No. `count` didn't change.
4. `10`. The cleanup remembers the render that created it.
5. No. Same value, so React skips the re-render.
6. No timer gets cancelled, so `setTerm` fires 5 times ("M", "Me", …, "Messi"), each 500 ms after its keystroke.
7. Any re-render, even from unrelated state, cancels the timer and restarts the 500 ms countdown.
