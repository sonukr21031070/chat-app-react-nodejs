import React from "react";

const backgrounds = [
  { name: "Purple", color: "#131324" },
  { name: "Blue", color: "#1e3a5c" },
  { name: "Green", color: "#1e5c3a" },
  { name: "Dark", color: "#222831" },
  { name: "Light", color: "#f5f6fa" },
  { name: "Pink", color: "#a8325c" },
];

export default function BackgroundSelector({ onChange, current }) {
  return (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <span style={{ color: "#fff", fontWeight: 500 }}>Background:</span>
      {backgrounds.map((bg) => (
        <button
          key={bg.name}
          onClick={() => onChange(bg.color)}
          style={{
            width: 24,
            height: 24,
            borderRadius: "50%",
            border: current === bg.color ? "2px solid #fff" : "1px solid #888",
            background: bg.color,
            cursor: "pointer",
            outline: "none",
          }}
          title={bg.name}
        />
      ))}
    </div>
  );
}
