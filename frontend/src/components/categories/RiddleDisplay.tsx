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
        <div className="category-container">
            <h3 className="category-title">Riddle of the Day</h3>
            {riddle.title && <p className="my-label">{riddle.title}</p>}
            {riddle.question && <p className="my-text">{riddle.question}</p>}
            <div className="solution">
                {showAnswer ? (
                    <p className="solution-answer">{riddle.answer}</p>
                ) : (
                    <button
                        className="solution-prompt"
                        onClick={() => setShowAnswer(true)}
                    >
                        Answer <span aria-hidden="true">↗</span>
                    </button>
                )}
            </div>
        </div>
    );
};

export default RiddleDisplay;
