import { useEffect, useRef, useState } from "react";

export function useToast(durationMs = 2500) {
  const [message, setMessage] = useState("");
  const timerRef = useRef(null);

  const showToast = (text) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setMessage(text);
    timerRef.current = window.setTimeout(() => {
      setMessage("");
      timerRef.current = null;
    }, durationMs);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { message, showToast };
}
