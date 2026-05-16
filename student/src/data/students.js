let students = [
    { id: 1, name: 'Alice', age: 20, grade: 'A' },
    { id: 2, name: 'Bob', age: 21, grade: 'B' },
    { id: 3, name: 'Charlie', age: 22, grade: 'C' },
  ];
  
  const getStudents = () => students;
  
  const addStudent = (newStudent) => {
    const id = students.length + 1;
    const studentWithId = { id, ...newStudent };
    students.push(studentWithId);
  };
  
  export { getStudents, addStudent };