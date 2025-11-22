// src/components/Toast.jsx
import React, { useEffect } from 'react';

export default function Toast({ id, text, onClose = () => {}, ms = 2500 }) {
  useEffect(() => {
    const t = setTimeout(onClose, ms);
    return () => clearTimeout(t);
  }, [id, ms, onClose]);

  return (
    <div className="toast" role="status" aria-live="polite">
      {text}
    </div>
  );
}
