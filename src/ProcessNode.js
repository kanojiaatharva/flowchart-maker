import React, { useState, useCallback } from 'react';
import { Handle } from 'reactflow';

export default function ProcessNode({ id, data }) {
  const [label, setLabel] = useState(data.label);

  const onChange = useCallback((evt) => {
    const newLabel = evt.target.value;
    setLabel(newLabel);
    data.label = newLabel; 
  }, [data]);

  return (
    <div style={{
        background: data.color || '#fff', 
        border: '1px solid #777', 
        padding: 10, 
        borderRadius: 5,
        minWidth: '150px',
        textAlign: 'center',
        fontWeight: data.fontWeight || 'normal'
    }}>
      <Handle type="target" position="top" style={{ background: '#555' }} />
      <div>
        <input 
            value={label} 
            onChange={onChange} 
            style={{ 
                border: 'none', 
                width: '100%', 
                textAlign: 'center',
                fontSize: '14px',
                background: 'transparent',
                fontWeight: 'inherit' // Inherit font weight from parent div
            }} 
        />
      </div>
      <Handle type="source" position="bottom" style={{ background: '#555' }} />
    </div>
  );
}