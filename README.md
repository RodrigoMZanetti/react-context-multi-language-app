🌍 React Context Multi-Language App

## Live Demo

👉 https://rodrigomzanetti.github.io/react-context-multi-language-app/

## Preview

## Preview

![App Preview](./public/React-ezgif.com-video-to-gif-converter.gif)

## Overview

- React Context Multi-Language App is a modern React application that demonstrates global state management using the Context API.
- The project allows users to dynamically switch between multiple languages, instantly updating the UI without prop drilling.
- It showcases how to manage shared state across components in a clean and scalable way using React Context, combined with component-based architecture and interactive UI elements.

## Features

- Global state management using React Context API
- Dynamic language switching with real-time UI updates
- Component-based architecture
- State lifting and centralized state control
- Event-driven UI (button interactions)
- Clean and reusable component structure
- Responsive and user-friendly interface
- Multi-language support (English, Spanish, Portuguese, Italian, German, French)

## Technologies Used

- React: UI development and component structure
- JavaScript (ES6+): logic and interactivity
- HTML5: semantic structure
- CSS3: styling and layout
- Vite: fast development environment and build tool
- React Context API: global state management
- BEM methodology: organized and scalable CSS

## Project Structure

react-context-multi-language-app/

- src/
- Provider/: Context creation and language data
- Main/: component responsible for rendering translated content
- LanguageSwitcher/: component for language selection
- App.jsx: global state and Provider wrapper
- main.jsx: application entry point
- assets/: static files
- index.html: root HTML file

## How to Run the Project

- Clone the repository
  git clone https://github.com/RodrigoMZanetti/react-context-multi-language-app.git
- Navigate to the project folder
  cd react-context-multi-language-app
- Install dependencies
  npm install
- Run the development server
  npm run dev
- Open in your browser
  http://localhost:5173

## Status

- Completed: core functionality implemented and deployed using GitHub Pages.

## Problem Solving

- One of the main challenges in this project was implementing global state management without relying on props. This was solved using the React Context API, allowing components to access shared data directly.
- Another challenge was ensuring that UI updates happened instantly when switching languages. This required a clear understanding of how state changes trigger re-renders in React.
- Additionally, handling deployment with GitHub Pages introduced issues related to path configuration in Vite, which were resolved by correctly setting the base property and optimizing the project structure.

## What I Learned

During this project I practiced:

- Using React Context API for global state management
- Avoiding prop drilling by sharing data across components
- Managing state at the root level and distributing it efficiently
- Building interactive UI with event-driven updates
- Structuring React applications in a scalable way
- Deploying a React app using GitHub Pages
- Debugging real-world issues like path errors and deployment problems

## Future Improvements

- Highlight active language button (better UX)
- Add more translated content (sections, labels, UI text)
- Persist selected language (localStorage)
- Add animations for smoother transitions
- Combine Context with React Router for multi-page experience

## Author

Rodrigo M. Zanetti

- GitHub: https://github.com/RodrigoMZanetti
- LinkedIn: https://www.linkedin.com/in/rodrigomzanetti
