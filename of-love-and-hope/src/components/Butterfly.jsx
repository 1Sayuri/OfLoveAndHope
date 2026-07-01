// A simple decorative butterfly, drawn in SVG so no image assets are needed.
// "They are free, and so are we."
function Butterfly({
  className = "",
  color = "#C1795A",
  size = 48,
  style = {},
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g>
        <path
          d="M50 50 C 35 15, 5 15, 8 40 C 10 58, 32 58, 50 50 Z"
          fill={color}
          opacity="0.85"
        />
        <path
          d="M50 50 C 65 15, 95 15, 92 40 C 90 58, 68 58, 50 50 Z"
          fill={color}
          opacity="0.95"
        />
        <path
          d="M50 52 C 38 70, 18 78, 20 62 C 21 52, 36 52, 50 52 Z"
          fill={color}
          opacity="0.7"
        />
        <path
          d="M50 52 C 62 70, 82 78, 80 62 C 79 52, 64 52, 50 52 Z"
          fill={color}
          opacity="0.8"
        />
        <ellipse
          cx="50"
          cy="50"
          rx="2.6"
          ry="10"
          fill="#3F4F35"
          opacity="0.6"
        />
        <circle cx="50" cy="42" r="2.2" fill="#3F4F35" opacity="0.6" />
      </g>
    </svg>
  );
}

export default Butterfly;
