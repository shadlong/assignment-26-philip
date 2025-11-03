let students = global.students || [
  { id: 1, name: 'John Doe', age: 20, grade: 'A' },
  { id: 2, name: 'Jane Smith', age: 22, grade: 'B' },
];

export default function handler(req, res) {
  const { id } = req.query;
  const studentIndex = students.findIndex(student => student.id === parseInt(id));

  if (req.method === 'PUT') {
    if (studentIndex !== -1) {
      students[studentIndex] = { ...students[studentIndex], ...req.body };
      res.status(200).json(students[studentIndex]);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } else if (req.method === 'DELETE') {
    if (studentIndex !== -1) {
      const deletedStudent = students.splice(studentIndex, 1);
      res.status(200).json(deletedStudent[0]);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } else {
    res.setHeader('Allow', ['PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
