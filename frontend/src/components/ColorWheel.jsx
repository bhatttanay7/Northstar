import { useEffect, useState } from "react";

function hexToHsl(hex) {
  const clean = hex.replace("#", "");
  const values = clean.match(/.{2}/g)?.map((value) => parseInt(value, 16) / 255);
  if (!values || values.length !== 3 || values.some((value) => Number.isNaN(value))) {
    return { hue: 0, saturation: 0, lightness: 50 };
  }

  const [red, green, blue] = values;
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  const difference = maximum - minimum;
  let hue = 0;
  const lightness = (maximum + minimum) / 2;
  let saturation = 0;

  if (difference) {
    saturation = difference / (1 - Math.abs(2 * lightness - 1));
    if (maximum === red) hue = ((green - blue) / difference) % 6;
    else if (maximum === green) hue = (blue - red) / difference + 2;
    else hue = (red - green) / difference + 4;
    hue *= 60;
  }

  return {
    hue: (hue + 360) % 360,
    saturation: Math.round(saturation * 100),
    lightness: Math.round(lightness * 100),
  };
}

function hslToHex(hue, saturation, lightness) {
  const h = ((hue % 360) + 360) % 360;
  const s = Math.min(100, Math.max(0, saturation)) / 100;
  const l = Math.min(100, Math.max(0, lightness)) / 100;
  const chroma = (1 - Math.abs(2 * l - 1)) * s;
  const secondary = chroma * (1 - Math.abs((h / 60) % 2 - 1));
  const offset = l - chroma / 2;
  const channels = h < 60 ? [chroma, secondary, 0]
    : h < 120 ? [secondary, chroma, 0]
      : h < 180 ? [0, chroma, secondary]
        : h < 240 ? [0, secondary, chroma]
          : h < 300 ? [secondary, 0, chroma]
            : [chroma, 0, secondary];

  return `#${channels.map((channel) => Math.round((channel + offset) * 255).toString(16).padStart(2, "0")).join("")}`;
}

function ColorWheel({ value, onChange, label }) {
  const [color, setColor] = useState(() => hexToHsl(value));
  const [hexValue, setHexValue] = useState(value.toUpperCase());

  useEffect(() => {
    setColor(hexToHsl(value));
    setHexValue(value.toUpperCase());
  }, [value]);

  function selectColor(hue, saturation = color.saturation) {
    const nextColor = { ...color, hue, saturation };
    setColor(nextColor);
    onChange(hslToHex(nextColor.hue, nextColor.saturation, nextColor.lightness));
  }

  function selectFromPointer(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const centerX = bounds.width / 2;
    const centerY = bounds.height / 2;
    const offsetX = event.clientX - bounds.left - centerX;
    const offsetY = event.clientY - bounds.top - centerY;
    const radius = Math.hypot(offsetX, offsetY);
    const maxRadius = bounds.width * 0.45;
    const hue = (Math.atan2(offsetY, offsetX) * 180 / Math.PI + 450) % 360;
    const saturation = Math.round(Math.min(radius / maxRadius, 1) * 100);
    selectColor(hue, saturation);
  }

  function handleKeyDown(event) {
    const keyChanges = {
      ArrowRight: [1, 0],
      ArrowUp: [0, 5],
      ArrowLeft: [-1, 0],
      ArrowDown: [0, -5],
    };
    const change = keyChanges[event.key];
    if (!change) return;
    event.preventDefault();
    selectColor(color.hue + change[0] * (event.shiftKey ? 10 : 1), color.saturation + change[1]);
  }

  const handleAngle = (color.hue - 90) * Math.PI / 180;
  const handleRadius = color.saturation * 0.45;
  const selectedColor = hslToHex(color.hue, color.saturation, color.lightness);

  return (
    <div className="color-wheel-control">
      <button
        className="color-wheel"
        type="button"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          selectFromPointer(event);
        }}
        onPointerMove={(event) => {
          if (event.buttons === 1) selectFromPointer(event);
        }}
        onKeyDown={handleKeyDown}
        role="slider"
        aria-label={`${label} color wheel`}
        aria-valuetext={`${label} ${selectedColor}`}
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={Math.round(color.hue)}
        style={{ "--wheel-handle-x": `${50 + Math.cos(handleAngle) * handleRadius}%`, "--wheel-handle-y": `${50 + Math.sin(handleAngle) * handleRadius}%`, "--wheel-handle-color": selectedColor }}
      >
        <span className="color-wheel-handle" />
      </button>
      <div className="color-wheel-controls">
        <label className="wheel-lightness-control">Brightness
          <input
            type="range"
            min="15"
            max="90"
            value={color.lightness}
            style={{ "--selected-hue": `hsl(${color.hue} 100% 50%)` }}
            onChange={(event) => {
              const lightness = Number(event.target.value);
              const nextColor = { ...color, lightness };
              setColor(nextColor);
              onChange(hslToHex(nextColor.hue, nextColor.saturation, lightness));
            }}
          />
        </label>
        <label className="wheel-hex-control">HEX
          <span>
            <i style={{ backgroundColor: value }} />
            <input
              aria-label={`${label} hex color`}
              maxLength={7}
              value={hexValue}
              onChange={(event) => {
                const nextValue = event.target.value.toUpperCase();
                setHexValue(nextValue);
                if (/^#[0-9A-F]{6}$/.test(nextValue)) onChange(nextValue);
              }}
              onBlur={() => setHexValue(value.toUpperCase())}
            />
          </span>
        </label>
      </div>
      <p className="color-wheel-hint">Pick a hue on the wheel, then move toward the center for a softer shade.</p>
    </div>
  );
}

export default ColorWheel;
