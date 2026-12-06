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
        <div className="category-container">
            <h3 className="category-title">Daily Quiz: {quiz.title}</h3>

            <div className="quiz-list">
                {quiz.questions.map((item, index) => (
                    <div key={index} className="quiz-item">
                        <p className="my-big-text">{item.question}</p>

                        <div className="solution">
                            {visibleAnswers[index] ? (<>
                                <p className="solution-answer">{item.answer}</p>
                                {item.explanation && (
                                    <p className="my-text">
                                        {item.explanation}
                                    </p>
                                )}
                            </>) : (
                                <button
                                    className="solution-prompt"
                                    onClick={() => revealAnswer(index)}
                                >
                                    Answer <span aria-hidden="true">↗</span>
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QuizDisplay;
