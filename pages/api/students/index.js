let students = [
  { id: 1, name: 'John Doe', age: 20, grade: 'A' },
  { id: 2, name: 'Jane Smith', age: 22, grade: 'B' },
];

global.students = students;

export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(students);
  } else if (req.method === 'POST') {
    const newStudent = req.body;
    newStudent.id = students.length + 1; 
    students.push(newStudent);
    res.status(201).json(newStudent);
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
