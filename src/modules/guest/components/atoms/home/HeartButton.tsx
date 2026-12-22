"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

export default function HeartButton() {
  const [active, setActive] = useState(false);

  function handlebutton(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    setActive(prev => !prev);
  }
  return (
    <>
      <button
        type="button"
        onClick={handlebutton}
        className="ds-bg-heart absolute top-2.5 right-2 cursor-pointer rounded-[12px] p-2.5 z-10"
      >
        <Heart
          className={`transition-color h-5 w-5 ${active ? "fill-red-500 text-red-500" : "text-gray-700 hover:text-red-500"}`}
        />
      </button>
    </>
  );
}
