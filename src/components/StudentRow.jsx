import { useState } from "react";

function StudentRow({ student, onUpdateScore }) {

  const [tempMarks, setTempMarks] = useState(student.marks);

  const isPassed = student.marks >= 40;

  const handleUpdate = () => {
    onUpdateScore(student.id, tempMarks);
  };

  return (
    <tr>
      {/* NAME */}
      <td>{student.name}</td>

      {/* MARKS (ONLY DISPLAY) */}
      <td>{student.marks}</td>

      {/* STATUS */}
      <td style={{ color: isPassed ? "green" : "red" }}>
        {isPassed ? "Pass" : "Fail"}
      </td>

      {/* ACTION COLUMN */}
      <td>
        <input
          type="number"
          value={tempMarks}
          onChange={(e) => setTempMarks(e.target.value)}
          style={{ width: "60px", marginRight: "10px" }}
        />

        <button onClick={handleUpdate}>save</button>
      </td>
    </tr>
  );
}

export default StudentRow;