import React, { useState, useEffect } from 'react';
import { loadData } from '../utils/helpers';
import audioHints from '../assets/audio'; // Assuming audio hints are imported from this path

const Quiz = () => {
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState([]);
    const [incorrectAnswers, setIncorrectAnswers] = useState([]);
    const [isAudioPlaying, setIsAudioPlaying] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            const data = await loadData(); // Load data from the Excel file
            setQuestions(data);
        };
        fetchData();
    }, []);

    const handleAnswer = (answer) => {
        const currentQuestion = questions[currentQuestionIndex];
        if (answer !== currentQuestion.correctAnswer) {
            setIncorrectAnswers([...incorrectAnswers, currentQuestion.word]);
            playAudioHint(currentQuestion.word);
        } else {
            setUserAnswers([...userAnswers, answer]);
            nextQuestion();
        }
    };

    const nextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            // Handle end of quiz logic here
        }
    };

    const playAudioHint = (word) => {
        setIsAudioPlaying(true);
        const audio = new Audio(audioHints[word]); // Assuming audioHints is an object mapping words to audio files
        audio.play();
        audio.onended = () => setIsAudioPlaying(false);
    };

    return (
        <div className="quiz-container">
            {questions.length > 0 && (
                <div className="question">
                    <h2>{questions[currentQuestionIndex].word} ({questions[currentQuestionIndex].partOfSpeech})</h2>
                    <p>{questions[currentQuestionIndex].exampleSentence}</p>
                    <div className="options">
                        {questions[currentQuestionIndex].options.map((option, index) => (
                            <button key={index} onClick={() => handleAnswer(option)}>
                                {option}
                            </button>
                        ))}
                    </div>
                    {isAudioPlaying && <p>Playing audio hint...</p>}
                </div>
            )}
        </div>
    );
};

export default Quiz;