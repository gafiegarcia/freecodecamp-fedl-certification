## Review: Tic-Tac-Toe

All tests pass. The `#reset` mix-up also teaches something: copy ids and class names from the user stories exactly as written. Tests look elements up by those exact names.

### What you did well

- **Constants live outside the component** (`index.jsx:3-17`). You used last review's lesson again without being asked.
- **`winner`, `hasWinner` and `isDraw` are calculated during render** (`:35-50`), not stored in state.
- **The board update is immutable** (`:60`). `prev.map(...)` returns a new array, so React sees a new reference and re-renders. Writing `board[i] = player` would change the array React already has, and React wouldn't notice.
- **The `role="status"` element is always in the DOM** (`:97`). Screen readers only announce changes to a live region that already exists. If you render it only after someone wins, the first message often isn't read out. You avoided that.
- **Grid lines come from `gap` with the background showing through** (`styles.css:205`). There are no borders to manage, and the outer edge stays clean.
- **`type="button"` on every button.** Good habit.

### Worth fixing

**1. `player` is state you can calculate from `board`** (`:21`, `:52-54`, `:61`, `:66`)

This is the same rule you already applied to `winner`. Here's a question to trace: when it's X's turn, how many marks are on the board? And when it's O's turn? Once you can answer that, `player` becomes one `const` line that reads `board`. `switchPlayer` and the `setPlayer` call in reset then go away.

Why it matters: two pieces of state that must stay in sync can drift apart, and that's a bug waiting to happen. There's also a smaller issue in `handleBtnClick`:

- the guard at `:57` reads `board` from this render;
- the update at `:60` uses `prev`;
- but the value it writes is `player`, from this render.

That's two different snapshots of state in three lines. It works because React re-renders between clicks. With `player` calculated, there's only one piece of state, so there's only one snapshot to think about.

**2. The win check runs the same logic twice** (`:23-48`)

You build the `x` and `o` lists, then run the same `some`/`every` check once for each. Another way: for each win condition, look at its three cells in `board` directly. If all three hold the same mark and it isn't empty, that mark wins. Put this in a function outside the component that returns `"X"`, `"O"` or `null`:

```jsx
const winner = getWinner(board);
```

The function never touches React: the same board always gives the same answer. That makes it easy to read, and easy to test once you get to the Testing section.

**3. Locked squares still look and act clickable** (`:73`)

After a win, `onClick` is `undefined`, but the button still shows the pointer cursor (from your reset at `styles.css:103`), can still be focused, and a screen reader still announces it as a normal button. The `disabled` attribute tells everyone, and your reset CSS already switches the cursor to `not-allowed`:

```jsx
// before
onClick={!hasWinner ? () => handleBtnClick(index) : undefined}

// after
onClick={() => handleBtnClick(index)}
disabled={hasWinner || value !== ""}
```

Disabled buttons don't fire click events, so the guard at `:57` becomes a backup rather than a requirement. After the change, check that the X/O color doesn't fade in light or dark mode. Browsers have their own styles for disabled buttons.

**4. Empty squares have no accessible name** (`:70-78`)

A screen reader hears "button, button, button…" nine times. You learned `aria-label` in RWD:

```jsx
aria-label={`Square ${index + 1}, ${value || "empty"}`}
```

### Small cleanups

- **`Number(index)`** (`:59`): `index` from `.map` is already a number. What made you add it? I'm curious whether `id={index}` made you think it was a string.
- **`id={index}`** (`:72`): nothing uses these ids. Ids are global to the page, so bare numbers can easily clash with something else, and `#0` isn't even a valid CSS selector without escaping. Remove them.
- **Unused utility classes** in `styles.css` (`.stack` at `:264`, `.sr-only` at `:299`, etc.): carried over from your template. They're harmless. Delete them if you like.

### Mechanism note: `useState(generateEmptyBoard())` (`:20`)

`generateEmptyBoard()` runs on every render. React only uses the result on the first render and throws it away after that. A small experiment:

1. Put a `console.log` inside `generateEmptyBoard`.
2. Click a few squares and watch the console.
3. Change the line to `useState(generateEmptyBoard)`, with no parentheses, and repeat.

Explain to yourself why the output changed. Creating a nine-item array costs almost nothing, so this isn't about speed. It's about knowing what runs when.

### Look ahead

- **Highlight the winning line:** have `getWinner` return the three cells as well as the mark. It's a nice UI touch and a good exercise in returning more than one value.
- **Testing section:** a pure `getWinner` is exactly the kind of function you'd write your first unit tests for.

---

I'd start with **#1**. When it's X's turn, how many marks are on the board? Tell me your answer before writing code.

If you want these notes saved as `review-notes.md` in the project folder, like project 06, I can write them there.
