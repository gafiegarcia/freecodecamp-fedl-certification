# Build a Color Picker App

**Objective:** Fulfill the user stories below and get all the tests to pass to complete the lab.

**User Stories:**

1. You should define and export a `ColorPicker` component.
2. You should use the `useState` hook.
3. You should have a `#color-picker-container` element with a white background.
4. You should have a `#color-input` element which should be a `color` input.
5. Your `#color-input` should be a child of `#color-picker-container`.
6. When `#color-input` is changed, `#color-picker-container` should have its background set to that new value.

**Tests:**

1. You should define and export a `ColorPicker` component.
2. You should use the `useState` hook.
3. You should use the return value of the `useState` hook.
4. You should use array destructuring to assign the return value of `useState` to two variables.
5. You should pass `#ffffff` as the initial value to your `useState` call.
6. You should render an element with `color-picker-container` as the `id`.
7. Your `#color-picker-container` should have a white background initially.
8. You should render an `input` element with an `id` of `color-input`.
9. Your `#color-input` should be a child of `#color-picker-container`.
10. Your `#color-input` should be a `color` input.
11. Your `#color-input` should have an `onChange` attribute.
12. Your `#color-input` should have an initial value of `#ffffff`.
13. The initial value of your `#color-input` should be managed by your `useState` hook.
14. When your `#color-input` value is changed, your `#color-picker-container` should change its background color to reflect that value.

_Ignore below_

## --seed-contents--

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Color Picker</title>
    <link rel="stylesheet" href="styles.css" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.development.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.development.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.26.5/babel.min.js"></script>
    <script
      data-plugins="transform-modules-umd"
      type="text/babel"
      src="index.jsx"
    ></script>
  </head>

  <body>
    <div id="root"></div>
    <script
      data-plugins="transform-modules-umd"
      type="text/babel"
      data-presets="react"
      data-type="module"
    >
      import { ColorPicker } from "./index.jsx";
      ReactDOM.createRoot(document.getElementById("root")).render(
        <ColorPicker />,
      );
    </script>
  </body>
</html>
```

```css
body,
html {
  margin: 0;
  padding: 0;
  height: 100%;
  font-family: Arial, sans-serif;
}

#color-picker-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  background-color: #ffffff;
}

input[type="color"] {
  position: absolute;
  margin-top: 50px;
  height: 40px;
}
```

```jsx
const { useState } = React;

export const ColorPicker = () => {};
```

# --solutions--

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Color Picker</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.development.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.development.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.26.5/babel.min.js"></script>
    <script
      data-plugins="transform-modules-umd"
      type="text/babel"
      src="index.jsx"
    ></script>
    <link rel="stylesheet" href="styles.css" />
  </head>

  <body>
    <div id="root"></div>
    <script
      data-plugins="transform-modules-umd"
      type="text/babel"
      data-presets="react"
      data-type="module"
    >
      import { ColorPicker } from "./index.jsx";
      ReactDOM.createRoot(document.getElementById("root")).render(
        <ColorPicker />,
      );
    </script>
  </body>
</html>
```

```css
body,
html {
  margin: 0;
  padding: 0;
  height: 100%;
  font-family: Arial, sans-serif;
}

#color-picker-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  background-color: #ffffff;
}

#pick-color-btn {
  padding: 15px 30px;
  font-size: 18px;
  color: white;
  background-color: #14183c;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 20px;
}

#pick-color-btn:hover {
  background-color: #08131f;
}

input[type="color"] {
  position: absolute;
  margin-top: 50px;
  height: 40px;
}

.stylep {
  color: #14183c;
  font-size: 15px;
  font-weight: bold;
  margin-bottom: 50px;
}
```

```jsx
const { useState } = React;

export const ColorPicker = () => {
  const [bgColor, setBgColor] = useState("#ffffff");

  const handleColorChange = (event) => {
    setBgColor(event.target.value);
  };

  return (
    <div id="color-picker-container" style={{ backgroundColor: bgColor }}>
      <p className="stylep">Choose a color using the color input below:</p>

      <input
        id="color-input"
        type="color"
        value={bgColor}
        onChange={handleColorChange}
      />
    </div>
  );
};
```
