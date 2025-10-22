import React from 'react'
import { Bookmark } from 'lucide-react';

export const Card = (props) => {

  return (
    <div className="card">
        <div className="top">
          <img src={props.logo} alt="" />
          <button>Save <Bookmark /></button>
        </div>
        <div className="middle">
          <p>{props.company} <span className='days'>{props.date}</span></p>
          <h3>{props.post} </h3>
          <div className="tags">
            <p>{props.tag1}</p>
            <p>{props.tag2}</p>
          </div>
        </div>
        <div className="bottom">
          <div className="pay">
          <h3>{props.pay}/hr</h3>
          <p>{props.location}</p>
        </div>
        <p>Apply Now</p>
      </div>
        </div>
  )
}
export default Card
