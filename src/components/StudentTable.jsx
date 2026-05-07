import StudentRow from "./StudentRow";

function StudentTable({ students, onUpdateScore }) {
  return (
    <table border="1" style={{ margin: "20px auto" }}>
      
      <thead>
        <tr>
          <th>Name</th>
          <th>Marks</th>
          <th>Status</th>
          <th>Update</th>
        </tr>
      </thead>

      <tbody>
        {students.map((student) => (
          <StudentRow
            key={student.id}
            student={student}
            onUpdateScore={onUpdateScore}
          />
        ))}
      </tbody>

    </table>
  );
}

export default StudentTable;