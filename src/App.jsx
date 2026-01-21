import React, { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const subjects = [
    { name: "MATHS", code: "22MAT31A", date: "JAN 27" },
    { name: "CO", code: "22CS32", date: "JAN 29" },
    { name: "DSA", code: "22CS33", date: "JAN 31" },
    { name: "OOP", code: "22CS34", date: "FEB 02" },
    { name: "PYTHON", code: "22CS363", date: "FEB 04" },
  ];

  return (
    <div className="app-container">
      <header>
        <h1>SEE Study Tracker</h1>
        <p>Track your module-wise preparation progress</p>
      </header>

      <main>
        {subjects.map((sub) => (
          <Subject
            key={sub.code}
            name={sub.name}
            code={sub.code}
            date={sub.date}
          />
        ))}
      </main>
    </div>
  );
}

function Subject({ code, name, date }) {
  // INITIALIZE STATE FROM LOCAL STORAGE
  // We use a function inside useState (Lazy Initialization) so it only runs once.
  const [modules, setModules] = useState(() => {
    const savedData = localStorage.getItem(`subject_${code}`);
    // If data exists, parse it; otherwise, return 5 'false' values (incomplete)
    return savedData ? JSON.parse(savedData) : Array(5).fill(false);
  });

  // Every time the 'modules' state changes for this subject, save it to LocalStorage.
  useEffect(() => {
    localStorage.setItem(`subject_${code}`, JSON.stringify(modules));
  }, [modules, code]);

  function toggleModule(index) {
    // IMPORTANT: In React, we never mutate state directly.
    // We create a copy, modify the copy, and set the state.
    const updatedModules = [...modules];
    updatedModules[index] = !updatedModules[index];
    setModules(updatedModules);
  }

  const completedCount = modules.filter(Boolean).length;
  const progressPercent = (completedCount / 5) * 100;

  return (
    <div className="subject-card">
      <nav>
        <div className="info-group">
          <span className="subject-code">{code}</span>
          <h2 className="subject-name">{name}</h2>
        </div>
        <div className="date-badge">{date}</div>
      </nav>

      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>

      <ul className="module-list">
        {modules.map((isDone, idx) => (
          <li
            key={idx}
            className={`module-item ${isDone ? "done" : ""}`}
            onClick={() => toggleModule(idx)}
          >
            M{idx + 1}
          </li>
        ))}
      </ul>

      <p className="status-text">
        {completedCount === 5
          ? "✅ Subject Ready"
          : `${completedCount}/5 Modules Done`}
      </p>
    </div>
  );
}
