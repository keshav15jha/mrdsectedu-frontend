import React from "react";
import { useParams } from "react-router-dom";

export default function Question(){
  const { id } = useParams();

  // Demo static question — in real app fetch /api/questions
  const q = {
    id,
    stem: "Which of the following is a principle of Physical Education?",
    options: ["Health first", "Only practice", "Theory only", "None of above"],
    video_url: null
  };

  return (
    <div className="card">
      <h3>Question {q.id}</h3>
      <p>{q.stem}</p>
      <div style={{marginTop:12}}>
        {q.options.map((opt, idx)=>(
          <label key={idx} style={{display:"block", marginBottom:8}}>
            <input type="radio" name="opt" /> {String.fromCharCode(65+idx)}. {opt}
          </label>
        ))}
      </div>

      <div style={{marginTop:12}}>
        <button>Next</button>
        <button style={{marginLeft:8, background:"#fff", color:"#2b6cb0", border:"1px solid #2b6cb0"}}>Mark for Review</button>
      </div>
    </div>
  )
}
