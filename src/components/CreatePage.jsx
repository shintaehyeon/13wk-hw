import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL =
  "https://69182cef21a96359486efe99.mockapi.io/students/students";

function CreatePage() {
  const [name, setName] = useState("");
  const [major, setMajor] = useState("");
  const [email, setEmail] = useState("");
  const [grade, setGrade] = useState("");

  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const navigate = useNavigate();

  const validate = () => {
    if (!name.trim()) {
      alert("Name을 입력하세요");
      nameRef.current.focus();
      return false;
    }
    if (!email.includes("@")) {
      alert("Email을 확인하세요");
      emailRef.current.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        major,
        email,
        grade: Number(grade),
      }),
    });

    navigate("/list");
  };

  return (
    <div>
      <h4>Add Student</h4>
      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <label>Name</label>
          <input
            ref={nameRef}
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mb-2">
          <label>Major</label>
          <input
            className="form-control"
            value={major}
            onChange={(e) => setMajor(e.target.value)}
          />
        </div>

        <div className="mb-2">
          <label>Email</label>
          <input
            ref={emailRef}
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label>Grade</label>
          <input
            className="form-control"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          />
        </div>

        <button className="btn btn-primary me-2">Save</button>
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/list")}
          type="button"
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default CreatePage;
