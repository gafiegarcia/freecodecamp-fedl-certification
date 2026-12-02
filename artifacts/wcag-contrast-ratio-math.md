## WCAG contrast ratio math

### 1. Relative luminance (L) of one color

Scale each channel (R, G, B) to 0–1:

```
c = channel / 255
```

Linearize each channel (undo sRGB gamma):

```
if c <= 0.04045:  c_lin = c / 12.92
else:             c_lin = ((c + 0.055) / 1.055) ^ 2.4
```

Weighted sum:

```
L = 0.2126 * R_lin + 0.7152 * G_lin + 0.0722 * B_lin
```

L ranges from 0 (black) to 1 (white).

### 2. Contrast ratio between two colors

```
ratio = (L_lighter + 0.05) / (L_darker + 0.05)
```

Ranges from 1:1 to 21:1.

### Black vs. white text crossover

```
vs black = (L + 0.05) / 0.05
vs white = 1.05 / (L + 0.05)
equal when (L + 0.05)^2 = 1.05 * 0.05  →  L ≈ 0.179
```

L < 0.179 → white text, otherwise black. Worst case is √21 ≈ 4.58:1.
