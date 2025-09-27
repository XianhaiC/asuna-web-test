"use client";

import { useEffect, useState } from "react";

export default function AsunaDynamicText({ text, onFinish = () => {} }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (text.slice(0, index) === text) {
        onFinish();
        return clearInterval(interval);
      }
      setIndex(index + 1);
    }, 25);
    return () => clearInterval(interval);
  }, [index, setIndex]);

  // restart animation whenever the text changes
  useEffect(() => {
    setIndex(0);
  }, [text]);

  return text.slice(0, index);
}
