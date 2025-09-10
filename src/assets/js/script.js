// This file contains the JavaScript code that handles the functionality of the quiz, including the digital clock, audio playback, quiz logic, and user interactions.

document.addEventListener('DOMContentLoaded', (event) => {
    const quizContainer = document.getElementById('quiz');
    const resultContainer = document.getElementById('result');
    const wordSourceContainer = document.getElementById('word-source');

    function displayQuiz() {
        wordSource.forEach((word, index) => {
            const questionElement = document.createElement('div');
            questionElement.classList.add('question');
            questionElement.innerHTML = `
                <p>${word.question}</p>
                ${word.choices.map((choice, i) => `
                    <label>
                        <input type="radio" name="question${index}" value="${i}">
                        ${choice}
                    </label>
                `).join('')}
            `;
            quizContainer.appendChild(questionElement);
        });
    }

    function showResults() {
        let correctAnswers = 0;
        wordSource.forEach((word, index) => {
            const selectedOption = document.querySelector(`input[name="question${index}"]:checked`);
            if (selectedOption && parseInt(selectedOption.value) === word.correctAnswer) {
                correctAnswers++;
            }
        });
        resultContainer.innerHTML = `You got ${correctAnswers} out of ${wordSource.length} correct.`;
    }

    displayQuiz();

    const submitButton = document.createElement('button');
    submitButton.textContent = 'Submit';
    submitButton.addEventListener('click', showResults);
    quizContainer.appendChild(submitButton);
});