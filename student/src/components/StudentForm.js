import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addStudent } from '../data/students'; // Import named export

const StudentForm = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [grade, setGrade] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newStudent = {
      name,
      age,
      grade,
    };

    addStudent(newStudent); // Call named export function

    setName('');
    setAge('');
    setGrade('');

    navigate('/');
  };

  return (
    <div>
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <label>Name: <input type="text" value={name} onChange={(e) => setName(e.target.value)} /></label><br />
        <label>Age: <input type="text" value={age} onChange={(e) => setAge(e.target.value)} /></label><br />
        <label>Grade: <input type="text" value={grade} onChange={(e) => setGrade(e.target.value)} /></label><br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default StudentForm;
