import React from 'react';
import { useParams } from 'react-router-dom';
import { getStudents } from '../data/students'; // Import named export

const StudentDetail = () => {
  const { id } = useParams();
  const students = getStudents(); // Call named export function
  const student = students.find(s => s.id === parseInt(id));

  if (!student) {
    return <div>Student not found.</div>;
  }

  return (
    <div>
      <h2>Student Detail</h2>
      <p>Name: {student.name}</p>
      <p>Age: {student.age}</p>
      <p>Grade: {student.grade}</p>
    </div>
  );
};

export default StudentDetail;
