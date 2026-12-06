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

    const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

    if (!tips) {
        return <p>Loading...</p>;
    }

    return (
        <div className="category-container">
            <h3 className="category-title">Daily Tips</h3>

            <div className="tips-list">
                {Object.entries(tips.tipDict).map(([key, tip]) => (
                    <div className="tip-item" key={key}>
                        <p className="my-label">{capitalize(tip.theme)}</p>
                        <p className="my-text">{tip.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TipDisplay;