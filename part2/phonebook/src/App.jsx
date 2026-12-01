import { useEffect, useState } from 'react'

import personService from './services/persons'

import Filter from './Filter'
import Notification from './Notification'
import PersonForm from './PersonForm'
import Persons from './Persons'

import './index.css'

const App = () => {
  const [persons, setPersons] = useState([])
  const [nameFilter, setNameFilter] = useState('')
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  
  useEffect(() => {
    personService
      .getPersons()
      .then((persons) => setPersons(persons))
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
  
  const handleSubmitPerson = (event) => {
    event.preventDefault()

    const existingPerson = persons.find((person) => person.name.toLowerCase() === newName.toLowerCase())
    if (existingPerson) {
      if (confirm(`${existingPerson.name} already added to the phonebook, replace the old number with a new one?`)) {
        const updatedPerson = {
          ...existingPerson,
          number: newNumber
        }

        personService
          .updatePerson(updatedPerson)
          .then((updatedPerson) => {
            setPersons(prevPersons => {
              return prevPersons.map((person) => {
                return person.id === updatedPerson.id
                  ? updatedPerson
                  : person
              })
            })
            setNewName('')
            setNewNumber('')
            setSuccessMessage(`Number updated for ${updatedPerson.name}`)
            setTimeout(() => {
              setSuccessMessage(null)
            }, 5000)
          })
      }

      return
    }

    const newPerson = { 
      name: newName,
      number: newNumber,
    }

    personService
      .createPerson(newPerson)
      .then((person) => {
        setPersons(persons.concat(person))
        setNewName('')
        setNewNumber('')
        setSuccessMessage(`Added ${newPerson.name}`)
        setTimeout(() => {
          setSuccessMessage(null)
        }, 5000)
      })
  }

  const handleDeletePerson = (personId) => {
    const personToDelete = persons.find((person) => person.id === personId)
    if (!personToDelete) return

    if (confirm(`Delete ${personToDelete.name}?`)) {
      personService
        .deletePerson(personId)
        .then(() => {
          setPersons(persons.filter((person) => person.id !== personId))
        })
        .catch((error) => {
          setErrorMessage(`Information of ${personToDelete.name} has already been removed from the server`)
          setTimeout(() => {
            setErrorMessage('')
          }, 5000)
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
        onSubmit={handleSubmitPerson}
        onNameChange={handleNameChange}
        onNumberChange={handleNumberChange}
      />
      <h2>Numbers</h2>
      <Persons persons={filteredPersons} onDeleteClick={handleDeletePerson} />
      {successMessage &&
        <Notification type="success" message={successMessage} />
      }
      {errorMessage &&
        <Notification type="error" message={errorMessage} />
      }
    </div>
  )
}

export default App