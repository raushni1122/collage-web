import React from 'react'
import "./About.css";

function About() {
    return (
        <div className='about'>
            <div className="about-left">
                <img src="/about.jpg" alt="student" className='about-img'/>
            </div>
            <div className="about-right">
                <h4>Welcome to Our University</h4>
                <h2>Shaping Bright Futures</h2>
                <br/>
                <p>
                    Our university is a place where knowledge meets innovation.
                    We provide world-class education with modern facilities and expert faculty.
                    Students here get opportunities to learn, grow, and explore their potential.
                    Our diverse programs are designed to prepare learners for global challenges.
                    With research, creativity, and leadership, we nurture tomorrow’s leaders.

                </p>
                <br/>
                <p>
                    Our university is dedicated to providing high-quality education for every student.
                    We combine modern teaching methods with strong academic traditions.
                    Students enjoy a vibrant campus life full of opportunities and activities.
                    Our faculty members guide learners to achieve both knowledge and skills.
                    We focus on research, innovation, and real-world experiences.
                    Join us to build a successful career and a brighter future.
                </p>
                <br/>
                <p>
                    Our university offers a welcoming environment for every learner.
                    We provide programs that help students explore their talents.
                    Modern classrooms and resources make learning easy and effective.
                    Teachers guide students with care and practical knowledge.
                    Campus life is filled with culture, creativity, and opportunities.
                    Together, we prepare you for success in studies and in life.
                </p>

            </div>
        </div>
    )
}

export default About
