const Part = ({ part }) => (
  <p>{part.name} {part.exercises}</p>
)

const Course = ({ course }) => {
  const total = course.parts.reduce((sum, part) => sum + part.exercises, 0)

  return (
    <div>
      <h2>{course.name}</h2>
      {course.parts.map(part =>
        <Part key={part.id} part={part} />
      )}
      <p><strong>Number of exercises {total}</strong></p>
    </div>
  )
}

export default Course