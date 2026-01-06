import { useEffect, useState } from "react";

export default function TypingText({ text, speed = 80 }) {
  const [display, setDisplay] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => {
        setDisplay(display + text[index]);
        setIndex(index + 1);
      }, speed);
      return () => clearTimeout(timer);
    }
  }, [index, text, display, speed]);

  return <h2 className="typing">{display} 💬</h2>;
}
