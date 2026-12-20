import React from 'react'

const Card = (propss) => {
  console.log(propss.user,propss.age)
  return (
        
       <div className="card">
       <img src={propss.img} alt="" />
        <h1>{propss.user}</h1>
        <p>hi i am cse student 2year diploma </p>
        <button>View Profile</button>
        
      </div>
  
  )
}

export default Card
