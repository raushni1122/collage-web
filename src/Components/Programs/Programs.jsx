import React from 'react'
import "./Programs.css";

const Programs = () => {
  return (
    <div>
      <div className="programs">
        <div className="program">
          <img src="/student1.jpg" alt="student" />
          <div className="captions"><p>Diploma</p></div>
        </div>
        <div className="program">
          <img src="/student2.jpg" alt="student" />
          <div className="captions"><p>Graduation</p></div>

        </div>
        <div className="program">
          <img src="/student3.jpg" alt="student" />
          <div className="captions"><p>Post Graduation</p></div>

        </div>
      </div>
    </div>
  )
}

export default Programs;
