import React from 'react'
import Hello from './Component/Hello'
import Welcome from './Component/Welcome'
import Student from './Component/Student'
import Course from './Component/Course'

function App() {
  const students={name:"Jeeva", dept:"IT" ,year:"III"}
  const courses=["Java" ,"Mern stack", "React JS"]
  return (
    <div>
      <Hello/>
      <Welcome/>
      <Student student={students}/>
      <Course courses={courses}/>
     </div>
  )
}

export default App