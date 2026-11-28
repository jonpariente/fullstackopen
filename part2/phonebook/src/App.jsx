import { useEffect, useState } from 'react'
import { getPersons, addPerson, deletePerson } from './services/persons'
import Filter from './Filter'
import PersonForm from './PersonForm'
import Persons from './Persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [nameFilter, setNameFilter] = useState('')
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  useEffect(() => {
    getPersons()
      .then((persons) => {
        setPersons(persons)
      })
  }, [])
  
  const filteredPersons = persons.filter((person) => 
    person.name.toLowerCase().includes(nameFilter.toLowerCase())
  )

  const handleNameFilterChange = (event) => {
    setNameFilter(event.target.value)
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }
  
  const handleAddPerson = (event) => {
    event.preventDefault()

    if (persons.some((person) => person.name === newName)) {
      alert(`${newName} already added to the phonebook`)
      return
    }

    const newPerson = { 
      name: newName,
      number: newNumber,
      id: persons.length + 1
    }

    addPerson(newPerson)
      .then((person) => {
        setPersons(persons.concat(person))
        setNewName('')
        setNewNumber('')
      })
  }

  const handleDeletePerson = (personId) => {
    const { name } = persons.find((person) => person.id === personId)
    if (confirm(`Delete ${name}?`)) {
      deletePerson(personId)
        .then(() => {
          setPersons(persons.filter((person) => person.id !== personId))
        })
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter nameFilter={nameFilter} onNameFilterChange={handleNameFilterChange} />
      <h2>Add a new</h2>
      <PersonForm
        name={newName}
        number={newNumber}
        onSubmit={handleAddPerson}
        onNameChange={handleNameChange}
        onNumberChange={handleNumberChange}
      />
      <h2>Numbers</h2>
      <Persons persons={filteredPersons} onDeleteClick={handleDeletePerson} />
    </div>
  )
}

export default App