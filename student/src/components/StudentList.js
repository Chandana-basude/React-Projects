import React from 'react';
import { Link } from 'react-router-dom';
import { getStudents } from '../data/students'; // Import named export

const StudentList = () => {
  const students = getStudents(); // Call named export function

  return (
    <div>
      <h2>Student List</h2>
      <ul>
        {students.map(student => (
          <li key={student.id}>
            <Link to={`/students/${student.id}`}>{student.name}</Link>
          </li>
        ))}
      </ul>
      <Link to="/students/add">Add Student</Link>
    </div>
  );
};

export default StudentList;
