const Persons = ({ persons, filter, onDelete }) => {
  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div>
      {personsToShow.map(person => (
        <div key={person.id}>{person.name} {person.number} <button onClick={() => onDelete(person.id)}>delete</button></div>
      ))}
    </div>
  )
}

export default Persons
