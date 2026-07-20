import React, { useState } from 'react';

export default function App() {
  const [courses] = useState([
    { id: 1, title: 'Cloud Infrastructure (AWS)', instructor: 'Fatebahadur Nandwanshi' },
    { id: 2, title: 'DevOps & CI/CD Pipelines', instructor: 'Fatebahadur Nandwanshi' },
    { id: 3, title: 'Containerization with Docker', instructor: 'Fatebahadur Nandwanshi' },
    { id: 4, title: 'Full Stack MERN Development', instructor: 'Fatebahadur Nandwanshi' },
  ]);

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: 'auto' }}>
      <header style={{ borderBottom: '2px solid #eee', marginBottom: '30px', paddingBottom: '20px' }}>
        <h1 style={{ color: '#2c3e50' }}>EduSpark Course Portal</h1>
        <p>Student Name : <strong>Jiya Pardeshi </strong></p>
      </header>

      <section>
        <h2 style={{ color: '#34495e' }}>Available Courses</h2>
        <div style={{ display: 'grid', gap: '15px' }}>
          {courses.map((course) => (
            <div key={course.id} style={{ 
              padding: '20px', 
              border: '1px solid #ddd', 
              borderRadius: '8px',
              backgroundColor: '#f9f9f9'
            }}>
              <h3 style={{ margin: '0 0 10px 0' }}>{course.title}</h3>
              <p style={{ margin: 0, fontSize: '0.9em', color: '#666' }}>
                Instructor: {course.instructor}
              </p>
              <button style={{ 
                marginTop: '15px', 
                padding: '8px 15px', 
                backgroundColor: '#3498db', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px',
                cursor: 'pointer' 
              }}>
                Enroll Now
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}