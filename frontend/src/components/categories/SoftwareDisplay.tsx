
import React, { useState, useEffect } from 'react';
import Software from '@shared/software';

const SoftwareDisplay: React.FC = () => {
    const [software, setSoftware] = useState<Software | null>(null);
    const [showSolution, setShowSolution] = useState(false);

    useEffect(() => {
        const fetchSoftware = async () => {
            const response = await fetch('/api/software');
            const data = await response.json();
            setSoftware(data);
        };

        fetchSoftware();
    }, []);

    if (!software) {
        return <p>Loading...</p>;
    }

    return (
        <div className="category-container">
            <h3 className="category-title">Daily Software Challenge</h3>

            <p className="my-label">{software.title}</p>
            <p className="my-text">{software.problem}</p>

            {software.code && (
                <div className="software-code-container">
                    <pre className="software-code">
                        <code>{software.code}</code>
                    </pre>
                </div>
            )}

            <div className="solution">
                {showSolution ? (
                    <p className="solution-answer">{software.solution}</p>
                ) : (
                    <button
                        className="solution-prompt"
                        onClick={() => setShowSolution(true)}
                    >
                        Solution <span aria-hidden="true">↗</span>
                    </button>
                )}
            </div>
        </div>
    );
};

export default SoftwareDisplay;
