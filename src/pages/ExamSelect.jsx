import React, {useState} from "react";
import { useNavigate } from "react-router-dom";

const EXAM_TYPES = ["NET","SLET","TET","CTET","Other"];
const SUBJECTS = ["Education","English","Commerce","Physical Education"];

export default function ExamSelect(){
  const [exam, setExam] = useState(EXAM_TYPES[0]);
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [difficulty, setDifficulty] = useState("Moderate");
  const navigate = useNavigate();

  function startPractice(){
    // For demo, navigate to a question id 1 (real app would fetch question set)
    navigate("/question/1");
  }

  return (
    <div className="card">
      <h2>Select Exam</h2>
      <div style={{display:"grid", gap:10}}>
        <label>Exam Type
          <select value={exam} onChange={e=>setExam(e.target.value)}>
            {EXAM_TYPES.map(e=> <option key={e} value={e}>{e}</option>)}
          </select>
        </label>

        <label>Subject
          <select value={subject} onChange={e=>setSubject(e.target.value)}>
            {SUBJECTS.map(s=> <option key={s} value={s}>{s}</option>)}
          </select>
        </label>

        <label>Difficulty
          <select value={difficulty} onChange={e=>setDifficulty(e.target.value)}>
            <option>Easy</option>
            <option>Moderate</option>
            <option>Tough</option>
          </select>
        </label>

        <div>
          <button onClick={startPractice}>Practice</button>
        </div>
      </div>
    </div>
  )
}
