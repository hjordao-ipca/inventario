import React from 'react';

const colors = {
    green: '#3cb371',
    yellow: '#ffd700',
    orange: '#ffa500',
    red: '#ff4500',
};

export default function ColorCard({ label, count, type }) {
    return (
        <div style={{
            padding: 20,
            borderRadius: 12,
            background: colors[type],
            color: '#fff',
            fontWeight: 'bold',
            textAlign: 'center',
            fontSize: 18,
        }}>
            {label}: {count}
        </div>
    );
}
