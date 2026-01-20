import React, { useEffect, useState } from 'react';
import ColorCard from '../components/ColorCard';
import { request } from '@strapi/helper-plugin';

export default function DashboardPage() {
    const [stats, setStats] = useState({
        green: 0,
        yellow: 0,
        orange: 0,
        red: 0,
    });

    const load = async () => {
        const products = await request('/products?pagination[pageSize]=5000', { method: 'GET' });

        const grouped = { green: 0, yellow: 0, orange: 0, red: 0 };
        products.forEach((p) => grouped[p.color]++);

        setStats(grouped);
    };

    useEffect(() => { load(); }, []);

    return (
        <div style={{ padding: 32 }}>
            <h1 style={{ marginBottom: 32 }}>Dashboard Inventário - Cruz Vermelha</h1>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr 1fr',
                gap: 20,
            }}>
                <ColorCard type="green" label="Verde" count={stats.green} />
                <ColorCard type="yellow" label="Amarelo" count={stats.yellow} />
                <ColorCard type="orange" label="Laranja" count={stats.orange} />
                <ColorCard type="red" label="Vermelho" count={stats.red} />
            </div>
        </div>
    );
}
