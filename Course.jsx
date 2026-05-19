import React from 'react'

function Course({courses}) {
  return (
    <div>
        <h2>Courses </h2>
        {courses.map((course,index)=>(
            <p key={index}>{course}</p>
        ))}
    </div>
  )
}

export default Course