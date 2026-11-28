import React, { useState, useEffect } from 'react';
import Quiz from '@shared/quiz';

const QuizDisplay: React.FC = () => {
    const [quiz, setQuiz] = useState<Quiz | null>(null);
    const [visibleAnswers, setVisibleAnswers] = useState<boolean[]>([]);

    const revealAnswer = (index: number) => {
        setVisibleAnswers((prev) =>
            prev.map((visible, i) => i === index ? true : visible)
        );
    };

    useEffect(() => {
        const fetchQuiz = async () => {
            const response = await fetch('/api/quiz');
            const newQuiz: Quiz = await response.json();

            setQuiz(newQuiz);
            setVisibleAnswers(Array(newQuiz.questions.length).fill(false));
        };

        fetchQuiz();
    }, []);

    if (!quiz) {
        return <p>Loading...</p>;
    }

    return (
        <div className="component-container">
            <h3 className="component-title">Daily Quiz: {quiz.title}</h3>

            <div className="list-group">
                {quiz.questions.map((item, index) => (
                    <div key={index} className="list-group-item">
                        <p className="my-label">{item.question}</p>

                        <div className="solution" onClick={() => revealAnswer(index)}>
                            {visibleAnswers[index] ? (
                                <>
                                    <p className="text-success">{item.answer}</p>
                                    <p className="my-description">{item.explanation}</p>
                                </>
                            ) : (
                                <span className="solution-prompt">Answer</span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QuizDisplay;
