import React, { useState } from 'react';

export default function InteractiveCounter(): React.JSX.Element {
  const [count, setCount] = useState(0);
  return (
    <div
      style={{
        border: '1px solid var(--ifm-color-emphasis-300)',
        borderRadius: 10,
        padding: '1rem 1.2rem',
        margin: '1rem 0',
        background: 'var(--ifm-background-surface-color)',
      }}
    >
      <p style={{ marginBottom: '0.75rem' }}>
        当前计数：<strong>{count}</strong>
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          className="button button--primary button--sm"
          onClick={() => setCount((v) => v + 1)}
        >
          +1
        </button>
        <button
          className="button button--secondary button--sm"
          onClick={() => setCount((v) => Math.max(0, v - 1))}
        >
          -1
        </button>
        <button
          className="button button--secondary button--sm"
          onClick={() => setCount(0)}
        >
          重置
        </button>
      </div>
    </div>
  );
}
