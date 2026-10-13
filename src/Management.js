import React, { useState } from "react";
import "./Management.css";

function Management() {

  // Student form
  const [student, setStudent] = useState({
    name: "",
    age: "",
    course: ""
  });

  // Students array
  const [students, setStudents] = useState([]);

  // Counter
  const [count, setCount] = useState(0);

  // Dark mode
  const [dark, setDark] = useState(false);

  // Accordion
  const [show, setShow] = useState(false);

  // Modal
  const [deleteIndex, setDeleteIndex] = useState(null);


  // Get input values
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };


  // Add student
  const addStudent = (e) => {
    e.preventDefault();

    setStudents([...students, student]);

    setStudent({
      name: "",
      age: "",
      course: ""
    });
  };


  // Delete student
  const deleteStudent = () => {
    setStudents(
      students.filter((_, index) => index !== deleteIndex)
    );

    setDeleteIndex(null);
  };


  // Students age 18 or above
  const adultStudents = students.filter(
    (student) => student.age >= 18
  );


  return (
    <div className={dark ? "app dark" : "app"}>

      <h1>Student Management</h1>

      {/* Theme */}
      <button onClick={() => setDark(!dark)}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>


      {/* Student Form */}
      <div className="box">

        <h2>Add Student</h2>

        <form onSubmit={addStudent}>

          <input
            name="name"
            placeholder="Name"
            value={student.name}
            onChange={handleChange}
          />

          <input
            name="age"
            placeholder="Age"
            type="number"
            value={student.age}
            onChange={handleChange}
          />

          <input
            name="course"
            placeholder="Course"
            value={student.course}
            onChange={handleChange}
          />

          <button>Add Student</button>

        </form>

      </div>


      {/* All Students */}
      <div className="box">

        <h2>All Students</h2>

        {students.map((student, index) => (

          <div className="student" key={index}>

            <p>Name: {student.name}</p>
            <p>Age: {student.age}</p>
            <p>Course: {student.course}</p>

            <button
              onClick={() => setDeleteIndex(index)}
            >
              Delete
            </button>

          </div>

        ))}

      </div>


      {/* 18+ Students */}
      <div className="box">

        <h2>Students 18 or Above</h2>

        {adultStudents.map((student, index) => (

          <p key={index}>
            {student.name} - {student.age} - {student.course}
          </p>

        ))}

      </div>


      {/* Counter */}
      <div className="box">

        <h2>Counter</h2>

        <h3>{count}</h3>

        <button onClick={() => setCount(count - 1)}>
          −
        </button>

        <button onClick={() => setCount(0)}>
          Reset
        </button>

        <button onClick={() => setCount(count + 1)}>
          +
        </button>

      </div>


      {/* Accordion */}
      <div className="box">

        <h2 onClick={() => setShow(!show)}>
          What is React? ▼
        </h2>

        {show && (
          <p>
            React is a JavaScript library used to create
            user interfaces and web applications.
          </p>
        )}

      </div>


      {/* Delete Modal */}
      {deleteIndex !== null && (

        <div className="modal">

          <div className="modal-box">

            <h2>Are you sure?</h2>

            <button
              onClick={() => setDeleteIndex(null)}
            >
              Cancel
            </button>

            <button onClick={deleteStudent}>
              Delete
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default Management;