import axios from 'axios'

const url = 'http://localhost:3001/persons'

const getPersons = () => {
  return axios
    .get(url)
    .then((response) => response.data)
}

const addPerson = (person) => {
  return axios
    .post('http://localhost:3001/persons', person)
    .then((response) => response.data)
}

export { getPersons, addPerson }