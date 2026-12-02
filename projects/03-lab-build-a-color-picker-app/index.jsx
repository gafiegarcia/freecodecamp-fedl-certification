const { useState } = React;

const getLightness = hex => {
  if (
    hex.startsWith("#") &&
    (
      hex.length === 7 ||
      hex.length === 4
    )
  ) {
    hex = hex.replace(/^#/, "");

    if (hex.length === 3) {
      hex = hex
        .split('')
        .map(char => char + char)
        .join('');
    }

    const r = Number.parseInt(hex.slice(0, 2), 16);
    const g = Number.parseInt(hex.slice(2, 4), 16);
    const b = Number.parseInt(hex.slice(4, 6), 16);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2 / 255 * 100;

    return l;
  }
};

export const ColorPicker = () => {
  const [bgColor, setBgColor] = useState("#ffffff");
  const style = {
    backgroundColor: bgColor,
    color: getLightness(bgColor) < 45 ? "#ffffff" : "#000000",
  };

  const handleColorChange = (e) => {
    const hex = e.target.value;
    setBgColor(hex);
  };

  return (
    <div id="color-picker-container" style={style}>
      <p>Change background color ({bgColor})</p>
      <input
        id="color-input"
        type="color"
        name="color"
        value={bgColor}
        onChange={handleColorChange}
      />
    </div>
  );
};