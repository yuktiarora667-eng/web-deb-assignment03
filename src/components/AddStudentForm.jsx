import { useState } from "react";

function AddStudentForm({ onAddStudent }) {

  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name === "" || marks === "") return;

    onAddStudent(name, marks);

    setName("");
    setMarks("");
  };

  return (
    <div className="form-box">
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      <button type="submit">Add Student</button>

    </form>
   </div> 
  );
}

export default AddStudentForm;