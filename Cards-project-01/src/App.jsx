import React from 'react'
import {Bookmark} from 'lucide-react'
import './index.css'
const App = () => {
  return (
    <div className='parent'>
      <div className="card">
      <div>
            <div className="top">
          <img src="data:image/png;base64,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" alt="" />
          <button>Save <Bookmark size={14} /></button>
        </div>
      <div className="center">
        <h3>Amazon <span>5 days ago</span></h3>
      <h2>Mern Full Stack developer</h2>
          <div className='tag'>
        <h4>Part time</h4>
        <h4>Senior level</h4>
      </div>
      </div>
      </div>
  
      <div className="bottom">
        
          <div>
            <h3>$120/hrs</h3>
            <p>Mumbai,India</p>
            
          </div>
        <button>Apply now</button>
      </div>
    
      </div>
    </div>
  )
}

export default App
