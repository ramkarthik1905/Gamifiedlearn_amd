import React, { useState } from 'react'

const lessons = [
  { id: 1, title: "HTML Basics", content: "HTML is the structure of a web page." },
  { id: 2, title: "CSS Basics", content: "CSS is used to style web pages." },
  { id: 3, title: "JavaScript Basics", content: "JavaScript makes web pages interactive." },
  { id: 4, title: "React Introduction", content: "React is a JavaScript library for building UI." }
]

function App() {
  const [selectedLesson, setSelectedLesson] = useState(null)

  return (
    <div className="container">
      <h1>📘 Offline Learning App</h1>
      <div className="layout">
        <div className="sidebar">
          <h2>Lessons</h2>
          {lessons.map(lesson => (
            <button 
              key={lesson.id}
              onClick={() => setSelectedLesson(lesson)}
              className="lesson-btn"
            >
              {lesson.title}
            </button>
          ))}
        </div>

        <div className="content">
          {selectedLesson ? (
            <>
              <h2>{selectedLesson.title}</h2>
              <p>{selectedLesson.content}</p>
            </>
          ) : (
            <p>Select a lesson to start learning.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default App