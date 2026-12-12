
# Recall — Flashcard Quiz App

**Remember. Revise. Repeat.**

Recall is an interactive flashcard and quiz application designed to help students learn, revise and track their academic progress.

Developed as part of the CodeAlpha App Development Internship.


## Live Demo

[Launch Recall — Flashcard Quiz App](https://smruthi2707-pixel.github.io/CodeAlpha_FlashcardQuiz/)


## Features

- 200 preloaded flashcards across 8 subjects
- Custom subjects and flashcards
- Interactive flashcard flipping
- Shuffle, bookmarks and difficult flashcards
- Search and filtering
- Multiple Choice quizzes
- Typed Answer quizzes
- Self Assessment quizzes
- Quiz results and answer review
- Learning activity charts
- Daily learning streaks
- Subject-wise quiz accuracy
- Achievement badges and celebrations
- JSON data import and export
- Restore default flashcards
- Reset learning progress
- Firebase Authentication
- Email and password registration
- Password reset through email
- Account-specific local learning data
- Light and dark themes
- Responsive user interface

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Firebase Authentication
- Browser localStorage
- JSON
- Git and GitHub
- GitHub Pages

## Available Subjects

1. HTML & CSS
2. JavaScript
3. Python
4. SQL & DBMS
5. AI & Machine Learning
6. Computer Networks
7. Operating Systems
8. Aptitude

## Project Structure

    Recall/
    ├── index.html
    ├── style.css
    ├── script.js
    ├── flashcards.js
    ├── firebase-config.js
    ├── auth.js
    ├── assets/
    │   └── icons/
    ├── README.md
    └── .gitignore

## Getting Started

1. Clone or download the repository.
2. Open the project in Visual Studio Code.
3. Run index.html using Live Server.
4. Register or sign in to start learning.

An internet connection is required for Firebase Authentication.

## Data Storage and Privacy

Firebase Authentication manages user accounts.

Flashcards, quiz history, achievements and learning progress are stored in browser localStorage using account-specific storage keys.

Learning data does not synchronize across devices.

Local storage is not a secure database-level isolation mechanism. Users should export backups before clearing browser data.

## Limitations

- Typed answers use normalized text matching.
- MCQ distractors are generated from existing flashcards.
- Self-assessment results are based on user ratings.
- Learning data is browser-specific.
- Email verification is not implemented.

## Developer

**S Smruthi**

B.Tech — Artificial Intelligence and Data Science

CodeAlpha App Development Intern
