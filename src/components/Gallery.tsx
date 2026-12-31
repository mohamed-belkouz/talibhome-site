"use client";
import { useState } from "react";
export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <img src={images[i]} alt={title} style={{ width: "100%", height: "min(480px,60vw)", objectFit: "cover", borderRadius: 22, display: "block" }} />
      {images.length > 1 && <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        {images.map((src, j) => <img key={j} src={src} alt="" onClick={() => setI(j)} style={{ width: 96, height: 66, objectFit: "cover", borderRadius: 12, cursor: "pointer", outline: j === i ? "3px solid #c9a45c" : "none" }} />)}
      </div>}
    </div>
  );
}
