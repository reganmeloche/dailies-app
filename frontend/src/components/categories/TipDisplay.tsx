import React, { useState, useEffect } from 'react';
import { TipSet } from '@shared/tip';

const TipDisplay: React.FC = () => {
    const [tips, setTips] = useState<TipSet | null>(null);

    useEffect(() => {
        const fetchTips = async () => {
            const response = await fetch('/api/tip');
            const data: TipSet = await response.json();
            setTips(data);
        };

        fetchTips();
    }, []);

    if (!tips) {
        return <p>Loading...</p>;
    }

    return (
        <div className="component-container">
            <h3 className="component-title">Daily Tips</h3>

            {Object.entries(tips.tipDict).map(([key, tip]) => (
                <div key={key}>
                    <p className="my-label">{tip.theme}</p>
                    <p className="my-description">{tip.text}</p>
                </div>
            ))}
        </div>
    );
};

export default TipDisplay;