- slight styles modification to match the example project a bit more
- also change text color dynamically based on `bgColor` state lightness (flip at 45% hsl lightness, no particular reason why I picked that number)
- also shows the currently selected hex color in the text because why not

## Review:

| Color            | HSL L | Your text | Actual contrast                       |
| ---------------- | ----- | --------- | ------------------------------------- |
| `#ffff00` yellow | 50%   | black     | ~19.6:1 ✅                            |
| `#00ff00` green  | 50%   | black     | ~15.3:1 ✅                            |
| `#0000ff` blue   | 50%   | **black** | **~2.4:1 ❌** (white would be ~8.6:1) |

All three get the same L, yet pure blue looks far darker than yellow. Human eyes are much more sensitive to green than to blue. HSL's L is just (max + min) / 2 (your line 25), so it treats R, G and B as equal.

Nudge: weight the channels by how sensitive the eye is to each. A common quick formula is:

```js
// perceived brightness, 0–255
const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
```

Swap it in, find a threshold that looks right (around 128 is a common start), and test blue again. Look ahead: the precise version is WCAG "relative luminance" and "contrast ratio", the same math accessibility checkers use.

[The exact math for WCAG contrast ratio](../../artifacts/wcag-contrast-ratio-math.md)

### Smaller things:

1. The `<p>` isn't a label for the input (index.jsx:45-46). Screen readers announce an unlabeled color input as just "color well". Use `<label htmlFor="color-input">Change background color ({bgColor})</label>`
2. `getLightness` sometimes returns `undefined` without saying so (index.jsx:28-29). Make it explicit (`return 100`). The input is also always 7-character hex (as required by HTML spec) so the 3-character branch never runs. Consider dropping the validation altogether. Either way, make the choice on purpose.
3. `name="color"` (:49) does nothing here because there's no `<form>` (harmless though).
