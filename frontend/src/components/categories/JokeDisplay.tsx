import React, { useState, useEffect } from 'react';
import Joke from '@shared/joke';

const JokeDisplay: React.FC = () => {
    const [joke, setJoke] = useState<Joke | null>(null);

    useEffect(() => {
        const fetchJoke = async () => {
            const response = await fetch('/api/joke');
            const data = await response.json();
            setJoke(data);
        };
    
        fetchJoke();  
    }, []);

    if (!joke) { return <p>Loading...</p>}
    return (
        <div className="category-container">
            <h3 className="category-title">Joke of the Day</h3>
            <p className="my-big-text">{joke.question}</p>
            {joke.punchline && (
                <p className="joke-punchline">{joke.punchline}</p>
            )}
        </div>
    );
};

export default JokeDisplay;
