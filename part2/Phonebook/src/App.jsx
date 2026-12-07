import { useState, useEffect } from 'react'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import personService from './services/PersonService'

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  useEffect (() => {
    personService.getAll().then(response => {
      setPersons(response)
    })
    .catch(e => {
      console.log(e);
    })
  },[])

  const addPerson = (event) => {
    event.preventDefault()

    const personExist = persons.find(person => person.name === newName)

    if(personExist){
      if(window.confirm(`${newName} is already added to phonebook, replace the old number with the new one ?`)){
        personService.update(personExist.id, {...personExist, number: newNumber}).then(returnedPerson =>{
          setPersons(persons.map(person => person.id === personExist.id ? returnedPerson : person))
          setNewName('')
          setNewNumber('')
        })
        .catch(e =>{
          console.log(e);
        })
      }

    } else {

      const personObject = {
        name: newName,
        number: newNumber
      }

      personService.create(personObject).then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        setNewName('')
        setNewNumber('')
      })
      .catch(e => {
        console.log(e);
      })
    }
  }

  const handlePersonChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleFilterChange = (event) => {
    setFilter(event.target.value)
  }

  const handleDelete = (id) => {
    const person = persons.find(person => person.id === id)
    if(window.confirm(`Delete ${person.name} ?`)){
      personService.remove(id).then(() =>{
        setPersons(persons.filter(person => person.id !== id))
      })
      .catch(e => {
        console.log(e);
      })
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter value={filter} onChange={handleFilterChange} />
      <h2>add a new</h2>
      <PersonForm
        onSubmit={addPerson}
        newName={newName}
        onNameChange={handlePersonChange}
        newNumber={newNumber}
        onNumberChange={handleNumberChange}
      />
      <h2>Numbers</h2>
      <Persons persons={persons} filter={filter} onDelete={handleDelete} />
    </div>
  )
}

export default App