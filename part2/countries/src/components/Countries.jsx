import { useState } from "react"
import Country from "./Country"

const Countries = ({ countries, filter }) => {
  const [shown, setShown] = useState([])

  if (filter === '') {
    return null
  }

  const filtered = countries.filter(country =>
    country.name.common.toLowerCase().includes(filter.toLowerCase())
  )

  if (filtered.length === 1) {
    return <Country country={filtered[0]} />
  }

  if (filtered.length > 10) {
    return <div>Too many matches, specify another filter</div>
  }

  const handleClick = (country) => {
    const id = country.cca3
    setShown(shown.includes(id)
      ? shown.filter(s => s !== id)
      : shown.concat(id))
  }

  return (
    <div>
      {filtered.map(country => {
        const isShown = shown.includes(country.cca3)
        return (
          <div key={country.cca3}>
            {country.name.common}{' '}
            <button onClick={() => handleClick(country)}>
              {isShown ? 'Hide' : 'Show'}
            </button>
            {isShown && <Country country={country} />}
          </div>
        )
      })}
    </div>
  )
}

export default Countries
