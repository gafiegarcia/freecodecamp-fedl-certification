> review-fcc-project (Opus 5.5)

Read everything: the JSX, CSS, HTML, the user stories and the test hints. Here's the review.

# Review: Event RSVP (Lab 05)

**Verdict:** The tests pass and the structure is good. There's one real bug, and the tests can't catch it. I'll explain that bug in full first. Everything else is a short list at the end, which we can go through one at a time.

### What you did well

- **A data-driven `fields` array** plus one reusable `<Field>`. Adding a sixth field only needs a new object.
- **One `handleChange` for every input**, using a computed key (`[e.target.name]`) and the updater form (`prev => …`).
- **`??` and `||` are each used in the right place.** `initialValue ?? ""` (`index.jsx:74`) keeps `false` and `1` and only replaces a missing value. `value || "None"` (`index.jsx:125`) also replaces `""`. That's a subtle difference and you got both right.
- **Your README note** about the checkbox and number field overlapping is real product thinking.

---

## 🐛 The main issue: your checkbox isn't actually controlled

At `index.jsx:105-106` you pass two props:

```jsx
value={type !== "checkbox" && values[name]}
checked={type === "checkbox" && values[name]}
```

But look at what `Field` takes in (`index.jsx:49-55`):

```jsx
function Field({ labelText, inputAttributes, value, onChangeHandler, classes = [] })
```

There's no `checked` there, so `Field` never reads that prop and the `<input>` never gets it. The checkbox only gets `value={false}`.

**Why it still seems to work:** React only treats a checkbox as controlled when it has a `checked` prop. Without one, the browser handles the tick by itself, like plain HTML. `onChange` still runs and your state still updates, so the tests pass. The difference is that state and the checkbox are now two separate copies that just happen to agree.

**Try this to see it** (5 minutes, revert afterwards):

1. Open DevTools → Elements and inspect the checkbox. You'll see `value="false"` on it, because React turned your `false` into the string `"false"`.
2. Add a temporary button that sets the state back to the start:
   ```jsx
   <button
     type="button"
     onClick={() =>
       setValues((v) => ({ ...v, "bringing-additional-guests": false }))
     }
   >
     reset checkbox
   </button>
   ```
   Tick the box, then click reset. Your state is now `false`, but the box stays ticked. That mismatch is what "uncontrolled" means.

**The fix has two parts:**

1. `Field` has to accept `checked` and pass it to the `<input>`.
2. Replace `&&` with `undefined`. `cond && x` gives `false` when the condition fails, and `false` counts as a real value. So text inputs would get `checked={false}` and the checkbox would get `value={false}`. `undefined` is how you say "this prop isn't here at all":

```jsx
// in EventRSVPForm
const isCheckbox = type === "checkbox";
<Field
  key={name}
  {...field}
  value={isCheckbox ? undefined : values[name]}
  checked={isCheckbox ? values[name] : undefined}
  onChangeHandler={handleChange}
/>

// in Field: destructure `checked` and pass it on
<input {...inputAttributes} className="fluid-fs" value={value} checked={checked} onChange={onChangeHandler} />
```

Afterwards, run the reset experiment again. The box should now untick when the state changes.

---

## Next up (one at a time, when you're ready)

2. **The confirmation updates live.** After you submit, editing a field changes the "RSVP Submitted!" box too, because it reads the current `values`. fCC's reference solution saves a separate `submittedData` copy at submit time. This is a design decision, not a typo.
3. **The attendees value changes type.** It starts as the number `1`, but after any edit it becomes the string `"2"`, because `e.target.value` is always a string. That's harmless here, but it would break any math you do later.
4. **Simpler confirmation loop.** `index.jsx:117-120` goes through `values` and uses `.find()` to look up each label. Going through `fields` instead gives you `labelText` and `name` directly, with no lookup.
5. **Small style points:** `return setValues(...)` doesn't need the `return` (`:80`), and React convention would name the prop `onChange` rather than `onChangeHandler`.
6. **HTML and accessibility:** `index.html` has no `<meta name="viewport">` and no `<html lang>` (both from your RWD cert). Also, a `role="status"` region that only appears after submit may not get read out by screen readers. Live regions work most reliably when they're already in the DOM before their content changes.
7. **CSS (Look ahead):** `progress()` (`styles.css:180`) is very new and not every browser supports it yet. Where it's missing, your fluid font sizes and body padding quietly stop working. Worth testing in Safari.

Start with the checkbox fix and the reset experiment. Tell me what you see, then we'll move on to #2.
