import React, { useState, useEffect } from 'react';
import Riddle from '@shared/riddle';

const RiddleDisplay: React.FC = () => {
    const [riddle, setRiddle] = useState<Riddle | null>(null);
    const [showAnswer, setShowAnswer] = useState(false);

    useEffect(() => {
        const fetchRiddle = async () => {
            const response = await fetch('/api/riddle');
            const data = await response.json();
            setRiddle(data);
        };

        fetchRiddle();
    }, []);

    if (!riddle) {
        return <p>Loading...</p>;
    }

    return (
        <div className="component-container">
            <h3 className="component-title">Riddle of the Day</h3>

            {riddle.title && (<p className="my-label">{riddle.title}</p>)}

            {riddle.question && (<p className="my-description">{riddle.question}</p>)}

            {riddle.answer && (
                <div className="solution" onClick={() => setShowAnswer(true)}>
                    {showAnswer ? 
                        (<p>{riddle.answer}</p>) : 
                        (<span className="solution-prompt">Answer</span>)}
                </div>
            )}
        </div>
    );
};

export default RiddleDisplay;
