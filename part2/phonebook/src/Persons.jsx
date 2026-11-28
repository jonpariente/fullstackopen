const Person = ({ person, onDeleteClick }) => {
  return (
    <div>{person.name} {person.number} <button onClick={() => onDeleteClick(person.id)}>Delete</button></div>
  )
}

const Persons = ({ persons, onDeleteClick }) => {
  return persons.map((person) => <Person key={person.id} person={person} onDeleteClick={onDeleteClick} />)
}

export default Persons