# experienced-practice

## Project Overview
This project is a mobile-compatible English vocabulary multiple-choice quiz designed to enhance language learning through interactive features. It includes a digital clock displaying Japan time, a quiz with audio hints, and a focus on user engagement through personalized learning.

## Features
- **Digital Clock**: Displays the current time in Japan with a visually appealing design.
- **Multiple-Choice Quiz**: Users can test their vocabulary knowledge with randomly generated questions.
- **Audio Hints**: Automatically plays audio hints for each question, with example sentences displayed for context.
- **Individual Word Playback**: Users can listen to the pronunciation of each word.
- **Error Tracking**: Incorrect answers are prioritized in future quizzes to aid learning.
- **Dynamic Content**: Quiz content is sourced from an Excel file or can be hardcoded for testing.

## Project Structure
```
experienced-practice
├── src
│   ├── assets
│   │   ├── css
│   │   │   └── styles.css
│   │   ├── js
│   │   │   └── script.js
│   │   └── audio
│   ├── components
│   │   ├── Clock.js
│   │   ├── Quiz.js
│   │   └── Results.js
│   ├── data
│   │   └── experienced-practice.xlsx
│   ├── index.html
│   └── utils
│       └── helpers.js
├── package.json
├── README.md
└── server.py
```

## Setup Instructions
1. **Clone the Repository**: 
   ```
   git clone <repository-url>
   cd experienced-practice
   ```

2. **Install Dependencies**: 
   ```
   npm install
   ```

3. **Run the Application**: 
   ```
   python server.py
   ```

4. **Access the Quiz**: Open your web browser and navigate to `http://localhost:5000` (or the specified port).

## Usage Guidelines
- Start the quiz by clicking the "Start Quiz" button on the main page.
- Listen to audio hints and read example sentences to assist with answering questions.
- Review your results at the end of the quiz to identify areas for improvement.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License. See the LICENSE file for details.