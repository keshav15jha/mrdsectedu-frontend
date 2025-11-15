import React from "react";
import { Link } from "react-router-dom";

export default function Home(){
  return (
    <div>
      <div className="card">
        <h1>Practice for NET, SLET, TET, CTET & more</h1>
        <p>AI-Generated Questions + Video Explanations — Verified by Experts.</p>
        <div style={{marginTop:12}}>
          <Link to="/select"><button>Start Practice Test</button></Link>
        </div>
      </div>

      <div className="card">
        <h3>Why MRDSECTEdu</h3>
        <p>Focused tests, video solutions and analytics to track progress.</p>
      </div>
    </div>
  )
}
