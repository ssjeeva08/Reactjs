import React from 'react'

export default function Welcome() {
    const hour=new Date().getHours();
    
    const greet=hour<12 ? "Good Morning":hour<17?"Good Afternoon":"Good Evening";

      return (
    <div style={{color:"black"}}><br></br>Hii! {greet} </div>
  )
}