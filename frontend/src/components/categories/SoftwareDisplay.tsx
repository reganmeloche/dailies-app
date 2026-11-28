
import React, { useState, useEffect } from 'react';
import Software from '@shared/software';
import './SoftwareDisplay.css';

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
        <div className="component-container">
            <h3 className="component-title">Daily Software Challenge</h3>

            <p className="my-label">{software.title}</p>
            <p className="my-description">{software.problem}</p>

            {software.code && (
                <div className="software-code-container">
                    <pre className="software-code">
                        <code>{software.code}</code>
                    </pre>
                </div>
            )}

            <div
                className="solution"
                onClick={() => setShowSolution(true)}
            >
                {showSolution ? (
                    <p>{software.solution}</p>
                ) : (
                    <span className="solution-prompt">Solution</span>
                )}
            </div>
        </div>
    );
};

export default SoftwareDisplay;
