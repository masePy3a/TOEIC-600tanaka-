import React from 'react';

const Results = ({ incorrectAnswers, totalQuestions }) => {
    const incorrectCount = incorrectAnswers.length;
    const score = totalQuestions > 0 ? ((totalQuestions - incorrectCount) / totalQuestions) * 100 : 0;

    return (
        <div className="results-container">
            <h2>Quiz Results</h2>
            <p>Total Questions: {totalQuestions}</p>
            <p>Incorrect Answers: {incorrectCount}</p>
            <p>Your Score: {score.toFixed(2)}%</p>
            {incorrectCount > 0 && (
                <div>
                    <h3>Words to Review:</h3>
                    <ul>
                        {incorrectAnswers.map((word, index) => (
                            <li key={index}>{word}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Results;