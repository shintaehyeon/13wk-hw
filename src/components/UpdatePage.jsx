import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const API_URL =
  "https://69182cef21a96359486efe99.mockapi.io/students/students";

function UpdatePage() {
  const { state } = useLocation();
  const origin = state?.student;
  const navigate = useNavigate();

  const [student, setStudent] = useState(origin);
  const [count, setCount] = useState(0);

  const nameRef = useRef(null);
  const emailRef = useRef(null);

  useEffect(() => {
    if (!origin) {
      alert("수정할 학생 정보가 없습니다.");
      navigate("/list");
    }
  }, [origin, navigate]);

  const validate = () => {
    if (!student.name.trim()) {
      alert("Name을 입력하세요");
      nameRef.current.focus();
      return false;
    }
    if (!student.email.includes("@")) {
      alert("Email을 확인하세요");
      emailRef.current.focus();
      return false;
    }
    return true;
  };

  const updateField = async (field, value) => {
    const newStudent = { ...student, [field]: value };
    setStudent(newStudent);
    setCount((c) => c + 1);

    await fetch(`${API_URL}/${student.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newStudent.name,
        major: newStudent.major,
        email: newStudent.email,
        grade: Number(newStudent.grade),
      }),
    });
  };

  if (!student) return null;

  return (
    <div>
      <h4>
        Update Student{" "}
        <span className="text-muted">(수정 횟수: {count})</span>
      </h4>

      <div className="mb-2">
        <label>Name</label>
        <input
          ref={nameRef}
          className="form-control"
          value={student.name}
          onChange={(e) => updateField("name", e.target.value)}
        />
      </div>

      <div className="mb-2">
        <label>Major</label>
        <input
          className="form-control"
          value={student.major}
          onChange={(e) => updateField("major", e.target.value)}
        />
      </div>

      <div className="mb-2">
        <label>Email</label>
        <input
          ref={emailRef}
          className="form-control"
          value={student.email}
          onChange={(e) => updateField("email", e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label>Grade</label>
        <input
          type="number"
          className="form-control"
          value={student.grade}
          onChange={(e) => updateField("grade", e.target.value)}
        />
      </div>

      <button
        className="btn btn-secondary"
        onClick={() => {
          if (validate()) navigate("/list");
        }}
      >
        Back to List
      </button>
    </div>
  );
}

export default UpdatePage;
