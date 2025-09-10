function loadExcelData(filePath) {
    // Function to load data from the Excel file
    return new Promise((resolve, reject) => {
        // Logic to read Excel file and parse data
        // This is a placeholder for actual implementation
        // Use libraries like xlsx or exceljs to read the file
        // Example: xlsx.readFile(filePath)
        resolve(data); // Resolve with parsed data
    });
}

function playAudio(audioPath) {
    // Function to play audio from a given path
    const audio = new Audio(audioPath);
    audio.play().catch(error => {
        console.error("Error playing audio:", error);
    });
}

function getRandomElement(array) {
    // Function to get a random element from an array
    const randomIndex = Math.floor(Math.random() * array.length);
    return array[randomIndex];
}

function prioritizeIncorrectAnswers(incorrectAnswers) {
    // Function to prioritize incorrect answers for the next session
    return incorrectAnswers.sort((a, b) => a.attempts - b.attempts);
}

export { loadExcelData, playAudio, getRandomElement, prioritizeIncorrectAnswers };function speakQuestion() {
    const questionIndex = incorrectQuestions.length > 0 ? incorrectQuestions[0] : currentQuestion;
    const questionText = quizQuestions[questionIndex].question;
    const audio = new Audio(`assets/audio/${questionText}.mp3`);
    audio.play();
}function speakHint() {
    const questionIndex = incorrectQuestions.length > 0 ? incorrectQuestions[0] : currentQuestion;
    const hintText = quizQuestions[questionIndex].hint;
    const audio = new Audio(`assets/audio/${quizQuestions[questionIndex].question}_hint.mp3`);
    audio.play();
}