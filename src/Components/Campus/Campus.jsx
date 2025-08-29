import React from 'react'
import './Campus.css';

function Campus() {
    return (
        <div className='campus'>
            <div className="gallery">
                <img src="/gal1.jpg" alt="student" />
                <img src="/gal2.jpg" alt="student" />
                <img src="/gal3.jpg" alt="student" />
                <img src="/gal4.jpg" alt="student" />
            </div>
             <button className='btn'>see more</button>
        </div>
    )
}

export default Campus
