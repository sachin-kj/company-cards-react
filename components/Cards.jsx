 import React from 'react'
 import {Bookmark} from 'lucide-react'
 
 const Cards = (props) => {
   return (
     
       <div className="card">

        <div className="top">
     <img 
  className="ama" 
  src={props.brandLogo}
  alt="Amazon"
/>


          <button>save <Bookmark /></button>
        </div>

        <div className="center">
          <h3>{props.company} <span>{props.date}</span></h3>
          <h2>{props.post}</h2>
          <div>
           <h4>{props.tag}</h4>
           <h4>{props.tag2}</h4>
          </div>
        </div>
      <div className="bottom">
        <div>

          <h3>{props.salary}</h3>
          <p>{props.city}</p>
          </div>
          <button>Apply Now</button>
        
        </div>

      </div>

  
   )
 }
 
 export default Cards
 
 