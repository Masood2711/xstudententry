
import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [grade, setGrade] = useState("");
  const [students, setStudents] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !age || !grade) {
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      age,
      grade,
    };

    setStudents([...students, newStudent]);

    setName("");
    setAge("");
    setGrade("");
  };

  const handleClear = () => {
    setName("");
    setAge("");
    setGrade("");
  };

  const handleRemove = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div className="app-container">
      <div className="student-card">
        <h1>Student Entry Form</h1>
        <p className="subtitle">
          Add students and review the list below.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter student name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              type="number"
              id="age"
              name="age"
              placeholder="Enter student age"
              value={age}
              onChange={(event) => setAge(event.target.value)}
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="grade">Grade</label>
            <select
              id="grade"
              name="grade"
              value={grade}
              onChange={(event) => setGrade(event.target.value)}
              required
            >
              <option value="">Select grade</option>
              {Array.from({ length: 12 }, (_, index) => (
                <option key={index + 1} value={`Class ${index + 1}`}>
                  Class {index + 1}
                </option>
              ))}
            </select>
          </div>

          <div className="button-group">
            <button type="submit" className="add-button">
              Add Student
            </button>

            <button
              type="button"
              className="clear-button"
              onClick={handleClear}
            >
              Clear
            </button>
          </div>
        </form>

        <div className="student-list">
          <h2>Student List</h2>

          {students.length === 0 ? (
            <p className="empty-message">No students added yet.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Grade</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.age}</td>
                      <td>{student.grade}</td>
                      <td>
                        <button
                          className="remove-button"
                          onClick={() => handleRemove(student.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
