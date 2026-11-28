import React, { useState, useEffect } from 'react';
import Tip from '@shared/tip';

const TipDisplay: React.FC = () => {
    const [tip, setTip] = useState<Tip | null>(null);

    useEffect(() => {
        const fetchTip = async () => {
            const response = await fetch('/api/tip');
            const data = await response.json();
            setTip(data);
        };
    
        fetchTip();  
    }, []);

    if (!tip) { return <p>Loading...</p>}
    return (
        <div className="component-container">
            <h3 className="component-title">Daily Tip</h3>
            <p className="my-label">{tip.theme}</p>
            <p className="my-description">{tip.text}</p>
        </div>
    );
};

export default TipDisplay;
