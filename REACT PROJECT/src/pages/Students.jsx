import { Link } from "react-router-dom";

function Students() {
  const students = [
    { id: 1, name: "Babitha" },
    { id: 2, name: "Vaishu" },
    { id: 3, name: "Venu" }
  ];

  return (
    <div>
      <h1>Students List</h1>

      <ul>
        {students.map((student) => (
          <li key={student.id}>
            <Link to={`/students/${student.id}`}>
              {student.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Students;