const Course = ({courses}) => {

    const Header = (props) => <h1>{props.course}</h1>

    const Content = (props) => (
    <div>
        {props.parts.map(part => (
            <Part key={part.id} part={part} />
        ))}
    </div>
    )

    const Part = (props) => (
    <p>
        {props.part.name} {props.part.exercises}
    </p>
    )

    const Total = (props) => {
        let total = props.parts.reduce((acc, curr) => acc + curr.exercises, 0)
        return (
            <b>
                Total of {total} exercises 
            </b>
        )
    }


     return (
        <div>
            {courses.map(course => (
                <div key={course.id}>
                    <Header course={course.name} />
                    <Content parts={course.parts} />
                    <Total parts={course.parts}/>
                </div>
            ))}
        </div>
    )
}

export default Course