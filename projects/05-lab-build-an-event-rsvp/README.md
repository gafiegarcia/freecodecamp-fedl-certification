## Constraints

The lab kinda forces the use of both `input[type="number"]` and `input[type="checkbox"]` so that students can practice both, but the two fields realistically overlap: "Number of Attendees" vs "Bringing additional guests?". In real scenario, "Bringing additional guests?" should've been asked first, and only showing "Number of Attendees" when it's checked. (So I'll finish it, even if it doesn't realistically make sense)

## Changes made post-submission in the same file

index.html, because... dev server convention, so creating `index-revised.html` is a hassle. the changes:

- `<meta name="viewport">`
- `lang="en"` in `<html>`

## Mistakes

Based on ./review-notes.md.

1. `input[type="checkbox"]` isn't actually a controlled input, even though the tests don't check it. Cause: `checked` isn't passed to `Field`... the browser owns `input.checked` because of that (would've break things if I try to manipulate that state from React, e.g. resetting the field, as it'll need to have control to `checked` which I didn't give).
2. The confirmation reads the live form state (`values`), so editing a field after submitting changes the confirmation too! (doesn't make sense... a "dynamic confirmation" 🤡). Should've snapshot it at submit time (fix in -revised, using another state for that).
3. attendees value changes type. initialValue is a number, but DOM `value` property is always a string. It's not a problem, but will be a problem if I do math on it. Revised, made consistent (always string from the start); catch: "1e1" will be printed as is.
4. jsx list in confirmation is roundabout. Loops over `values` -> but I need `labelText`, so I used `.find()` on `fields`. Revision: loop over `fields`... simpler loop. Getting the value from `submittedValues` is then as simple as `submittedValues[name]`.
5. minor styling issue: arrow function with braces only containing `return` -> revised with implicit return (remove braces, ez with code action); `onChangeHandler` naming -> `onChange`: while "different" in a sense of how they work when passed to a function component vs html element, it's the same thing — a React prop, and the convention is to name them the same as `onChange`.
6. Didn't check the html boilerplate: no `<meta name="viewport">`, no `lang="en"` in `<html>` tag. Also `role="status"` that only appears after submit may not get read by screen readers -> revision: move the styling inside it (`div[role="status"]>div.confirmation-container`).

./index-revised.jsx is me right-ing my wrongs after submission, a different file, original preserved and displayed (shame).
