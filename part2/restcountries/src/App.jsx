import axios from "axios"
import { useEffect, useState } from "react"

const Countries = ({ countries, onSelectCountry }) => {
  return countries.map((country) => {
    return (
      <div key={country.cca2}>
        {country.name.common}
        <button type="button" onClick={() => onSelectCountry(country)}>Show</button>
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
      <Weather country={country} />
    </>
  )
}

const Weather = ({ country }) => {
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    if (!country) return

    const lat = country.capitalInfo?.latlng[0]
    const lng = country.capitalInfo?.latlng[1]

    if (lat === null || lng === null) return

    const apiKey = import.meta.env.VITE_OPEN_WEATHER_API_KEY

    axios
      .get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&appid=${apiKey}`)
      .then((response) => setWeather(response.data))
  }, [country])

  if (!weather) return

  return (
    <>
      {country.capital.map((capital) => <h2 key={capital}>Weather in {capital}</h2>)}
      <div>Temperature {weather.main.temp} Celsius</div>
      {weather.weather.map((weatherCondition) => {
        return <img key={weatherCondition} src={`https://openweathermap.org/payload/api/media/file/${weatherCondition.icon}.png`} alt={weatherCondition.description} />
      })}
      <div>Wind: {weather.wind.speed} m/s</div>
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

  const handleSearch = (event) => {
    setSearchTerm(event.target.value)
    setSelectedCountry(null)
  }

  const filteredCountries = countries.filter((country) => 
    country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <div>Find countries <input value={searchTerm} onChange={handleSearch} /></div>
      {searchTerm && (
        selectedCountry
          ? <Country country={selectedCountry} />
          : filteredCountries.length > 10
            ? <div>Too many matches, specify another filter</div>
            : filteredCountries.length === 1
              ? <Country country={filteredCountries[0]} />
              : <Countries countries={filteredCountries} onSelectCountry={setSelectedCountry} />
      )}
    </>
  )
}

export default App