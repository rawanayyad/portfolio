"use client";

import { useState } from "react";
import { theme } from "@/lib/data";

// A tool for you while you work: try the colors on the real page.
// When you like one, write its number in lib/data.ts
export default function ColorPicker() {
  const [chosen, setChosen] = useState<string>(theme);

  const choose = (number: string) => {
    document.documentElement.setAttribute("data-theme", number);
    setChosen(number);
  };

  return (
    <div className="color-picker" dir="rtl" lang="ar">
      <span>الألوان</span>
      {["0", "1", "2", "3", "4", "5", "6"].map((number) => (
        <button
          key={number}
          data-theme={number}
          onClick={() => choose(number)}
          aria-pressed={chosen === number}
        >
          {number}
        </button>
      ))}
    </div>
  );
}
