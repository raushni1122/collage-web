import React, { useRef } from 'react'
import './Word.css';

function Word() {
  const slider = useRef();
  const tx = useRef(0);

  const slideForword = () => {
    if (tx.current > -75) {   
      tx.current -= 25;
    }
    slider.current.style.transform = `translateX(${tx.current}%)`;
  }

  const slideBackword = () => {
    if (tx.current < 0) {
      tx.current += 25;
    }
    slider.current.style.transform = `translateX(${tx.current}%)`;
  }

  return (
    <div className='word'> 
      <img src="/previous.png" alt="arrow" className='next' onClick={slideForword} />
            <img src="/next.png" alt="arrow" className='back' onClick={slideBackword} />


      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src="/pro1.jpg" alt="student" />
                <div>
                  <h3>Daniel Kim</h3>
                  <span> South Korea</span>
                </div>
              </div>
              <p>Studying with Edusity gave me unmatched opportunities and personal growth. The friendly mentors, advanced learning environment, and outstanding academic culture have clearly surpassed my expectations and helped me build a strong foundation for a successful global career.</p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src="/pro2.jpg" alt="student" />
                <div>
                  <h3>Sophia Martinez</h3>
                  <span>Toronto, Canada</span>
                </div>
              </div>
              <p>Enrolling at Edusity was the smartest choice I have ever taken. The dedicated staff, high-quality resources, and student-centered environment have gone beyond my imagination and prepared me exceptionally well for academic and professional success worldwide.</p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src="/pro3.jpg" alt="student" />
                <div>
                  <h3>Arjun Mehta</h3>
                  <span>Mumbai, India</span>
                </div>
              </div>
              <p>My experience at Edusity has been remarkable and truly rewarding. The engaging courses, excellent professors, and supportive campus atmosphere have exceeded my expectations and provided me with incredible skills that shaped my career and future opportunities.</p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src="/pro4.jpg" alt="student" />
                <div>
                  <h3>Emily Carter</h3>
                  <span>London, UK</span>
                </div>
              </div>
              <p>Joining Edusity has been an amazing step in my life. The inspiring teachers, modern learning tools, and strong dedication to student growth have completely surpassed my goals and built confidence for my future career.</p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src="/pro5.jpg" alt="student" />
                <div>
                  <h3>Gapla Jha</h3>
                  <span>Mumbai, India</span>
                </div>
              </div>
              <p>My experience at Edusity has been remarkable and truly rewarding. The engaging courses, excellent professors, and supportive campus atmosphere have exceeded my expectations and provided me with incredible skills that shaped my career and future opportunities.</p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src="/pro3.jpg" alt="student" />
                <div>
                  <h3>Arjun Mishra</h3>
                  <span>Mumbai, India</span>
                </div>
              </div>
              <p>My experience at Edusity has been remarkable and truly rewarding. The engaging courses, excellent professors, and supportive campus atmosphere have exceeded my expectations and provided me with incredible skills that shaped my career and future opportunities.</p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src="/pro3.jpg" alt="student" />
                <div>
                  <h3>Rahul Singh</h3>
                  <span>Mumbai, India</span>
                </div>
              </div>
              <p>My experience at Edusity has been remarkable and truly rewarding. The engaging courses, excellent professors, and supportive campus atmosphere have exceeded my expectations and provided me with incredible skills that shaped my career and future opportunities.</p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src="/pro6.jpg" alt="student" />
                <div>
                  <h3>R.K. Jha</h3>
                  <span>Mumbai, India</span>
                </div>
              </div>
              <p>My experience at Edusity has been remarkable and truly rewarding. The engaging courses, excellent professors, and supportive campus atmosphere have exceeded my expectations and provided me with incredible skills that shaped my career and future opportunities.</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Word;
