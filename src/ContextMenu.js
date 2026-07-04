import React, { useState, useEffect, useRef } from 'react';

export default function ContextMenu({ contextMenu, onClose, onColorChange, onBoldToggle, nodes }) {
    const [color, setColor] = useState('#ffffff');
    const menuRef = useRef(null);

    // Find the node to get its current color and font weight
    const node = nodes.find(n => n.id === contextMenu.nodeId);
    const isBold = node?.data.fontWeight === 'bold';

    useEffect(() => {
        if (node) {
            setColor(node.data.color || '#ffffff');
        }
    }, [node]);

    // Close menu if clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                onClose();
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, [onClose]);

    const handleColorChange = (e) => {
        const newColor = e.target.value;
        setColor(newColor);
        onColorChange(contextMenu.nodeId, newColor);
    };

    const handleBoldToggle = () => {
        onBoldToggle(contextMenu.nodeId);
    };

    if (!contextMenu) return null;

    return (
        <div
            ref={menuRef}
            style={{
                position: 'absolute',
                top: contextMenu.y,
                left: contextMenu.x,
                background: 'white',
                border: '1px solid #ccc',
                borderRadius: '8px',
                padding: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                zIndex: 1000,
            }}
        >
            <div style={{ marginBottom: '8px', fontSize: '12px', fontWeight: 'bold' }}>Style Node</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <label style={{ fontSize: '12px' }}>Color:</label>
                <input type="color" value={color} onChange={handleColorChange} style={{ border: 'none', width: '40px', height: '30px', cursor: 'pointer' }}/>
            </div>
            <button 
                onClick={handleBoldToggle}
                style={{
                    ...buttonStyle,
                    fontWeight: isBold ? 'bold' : 'normal',
                    background: isBold ? '#e0e0e0' : '#f0f0f0'
                }}
            >
                B
            </button>
        </div>
    );
}

const buttonStyle = {
    width: '100%',
    marginTop: '8px',
    padding: '6px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    background: '#f0f0f0',
    cursor: 'pointer',
    fontSize: '14px'
};