import axios from "axios"
import { useEffect, useState } from "react"

const Countries = ({ countries }) => {
  if (countries.length > 10) {
    return <div>Too many matches, specify another filter</div>
  }
  
  if (countries.length === 1) {
    return <Country key={countries[0].cca2} country={countries[0]} />
  }

  return countries.map((country) => {
    return <div key={country.cca2}>{country.name.common}</div>
  })
}

const Country = ({ country }) => {
  return (
    <>
      <h1>{country.name.common}</h1>
      {country.capital.map((capital) => <div key={capital}>Capital {capital}</div>)}
      <div>Area {country.area}</div>
      <h2>Languages</h2>
      <ul>
        {Object.keys(country.languages ?? {}).map((languageCode) => {
          return <li key={languageCode}>{country.languages[languageCode]}</li>
        })}
      </ul>
      <img src={country.flags.png} alt={country.flags.alt} />
    </>
  )
}

const App = () => {
  const [countries, setCountries] = useState([])
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then((response) => setCountries(response.data))
  }, [])

  const handleChange = (event) => {
    setSearchTerm(event.target.value)
  }

  const matchingCountries = countries.filter((country) => 
    country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <div>Find countries <input value={searchTerm} onChange={handleChange} /></div>
      {searchTerm && <Countries countries={matchingCountries} />}
    </>
  )
}

export default App