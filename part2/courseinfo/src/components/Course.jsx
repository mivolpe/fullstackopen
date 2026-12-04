const Course = ({course}) => {

    const Header = (course) => <h1>{course.course}</h1>

    const Content = (course) => (
    <div>
        {course.parts.map(part => (
            <Part key={part.id} part={part} />
        ))}
    </div>
    )

    const Part = (course) => (
    <p>
        {course.part.name} {course.part.exercises}
    </p>
    )

    const Total = (course) => <p>Number of exercises {course.total}</p>


     return (
        <div>
        <Header course={course.name} />
        <Content parts={course.parts} />
        <Total
            total={
            course.parts[0].exercises +
            course.parts[1].exercises +
            course.parts[2].exercises
            }
        />
        </div>
    )
}

export default Course