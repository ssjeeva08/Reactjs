import React from 'react'

function Student({student}) {
  return (
    <div>
        <h3>Student info:</h3>
        <p>Name: {student.name}</p>
        <p>Department: {student.dept}</p>
        <p>Year: {student.year}</p>
    </div>
  )
}
export default Student