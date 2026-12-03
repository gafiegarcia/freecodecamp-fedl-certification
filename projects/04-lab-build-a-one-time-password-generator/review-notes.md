DON'T FORGET THE DEPENDENCY ARRAY! Current code only works because no unrelated
render happens during a countdown: `otp` can't change while the button is
disabled and every render comes from `setCountdown`. If there's another state
that changes independently, the effect will run on each render and basically
"freezes" the countdown (restarts it over and over without the countdown going
down).

DON'T FORGET A11Y -> check WCAG contrast plz.

- white on dodgerblue = 3.24
- #888 on #fafafc = 3.4

Don't forget RWD lessons:

1. meta "viewport" is missing
2. language (`<html lang="en">`) is missing.
3. body padding-inline + .container `{ width: min(100%, 400px); }` is better than `min-width` alone.

`|| ""` isn't needed because when `otp` is `null`, `otp && ...` becomes `null`
and React renders nothing for `null`, so `<p>` becomes empty as intended.
Suggestion: move `timerMessage` logic into plain JS before `return` to make the
markup easier to read.

`style={otp && otpStyle}` works because React treats `style={null}` as "no style".
But if otp were ever an empty string `""`, React would get `style=""` and throw an
error, since style needs an object. Suggestion: use **class** instead:

```jsx
<h2 id="otp-display" className={otp ? "otp-code" : undefined}></h2>
```

```css
#otp-display.otp-code {
  color: var(--black);
  /* and so on */
}
```

Be explicit. `color: "currentColor"` -> `inherit` or `var(--black)` instead (same thing, but explicit).

## Smaller cleanups

Use a param name in setter function different than the state itself; doesn't rely on shadowing, and explicit. Instead of `setCountdown((countdown) => countdown - 1)`, use `setCountdown((prev) => prev - 1)`.

`{otp ? otp : "Click..."}` can be shortened to `{otp || "Click..."}`

Random six digit generator alternative:

```js
String(Math.floor(Math.random() * 1_000_000)).padStart(6, "0");
```

## Look ahead

1. Real expiry uses timestamps, not tick counts. Each `setTimeout` runs a little late, and background tabs throttle to once per second or less. Real OTP stores `expiresAt = Date.now() + 5000` and calculates the remaining time from that.
2. `Math.random()` isn't cryptographically secure. Real OTPS are generated on the server; in the browser, `crypto.getRandomValues()` is the secure option.
