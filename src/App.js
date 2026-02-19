import React from 'react';
import './styles/App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to the React Learning Project</h1>
        <p>This project is designed to help you learn frontend development, JavaScript, and React.</p>
      </header>
      <main>
        <section>
          <h2>Learning Plan</h2>
          <ol>
            <li>Frontend Development Overview</li>
            <li>JavaScript Fundamentals</li>
            <li>React Introduction</li>
            <li>Building Components</li>
            <li>Routing and State Management</li>
            <li>Comparing React with Other Frameworks</li>
            <li>Final Project</li>
          </ol>
        </section>
      </main>
      <footer>
        <p>&copy; {new Date().getFullYear()} React Learning Project</p>
      </footer>
    </div>
  );
}

export default App;