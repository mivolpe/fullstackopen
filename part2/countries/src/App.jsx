import { useEffect } from "react"
import { useState } from "react"
import countryService from './services/CountriesService'
import Countries from './components/Countries'

const App = () => {
  const [countries, setCountries] = useState([])
  const [filter, setFilter] = useState('')

  useEffect(() =>{
    if(countries.length === 0){
      countryService.getAll().then(fetchedCountries =>{
        setCountries(fetchedCountries)
      })
      .catch(e =>{
        console.log(e)
      })
    }
  },[countries])

  const handleFilter = (e) =>{
    setFilter(e.target.value)
    
  }

  return (
    <div>
      <div>find countries <input value={filter} onChange={handleFilter} /></div>
      <Countries countries={countries} filter={filter} />
    </div>
  )
}

export default App