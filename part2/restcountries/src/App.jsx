import axios from "axios"
import { useEffect, useState } from "react"

const Countries = ({ countries, setSelectedCountry }) => {
  if (countries.length > 10) {
    return <div>Too many matches, specify another filter</div>
  }

  if (countries.length === 1) {
    return <Country country={countries[0]} />
  }

  return countries.map((country) => {
    return (
      <div key={country.cca2}>
        {country.name.common}
        <button type="button" onClick={() => setSelectedCountry(country)}>Show</button>
      </div>
    )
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
  const [selectedCountry, setSelectedCountry] = useState(null)

  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then((response) => setCountries(response.data))
  }, [])

  const handleChange = (event) => {
    setSearchTerm(event.target.value)
    setSelectedCountry(null)
  }

  const matchingCountries = countries.filter((country) => 
    country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <div>Find countries <input value={searchTerm} onChange={handleChange} /></div>
      {searchTerm && (
        selectedCountry
          ? <Country country={selectedCountry} />
          : <Countries countries={matchingCountries} setSelectedCountry={setSelectedCountry} />
      )}
    </>
  )
}

export default App