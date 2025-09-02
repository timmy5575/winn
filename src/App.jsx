import './App.css'
import NavBar from './navbar'
import Cards from './cards'
import Seacrh from './seacrh'
import { useState, useEffect } from 'react'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)
  const [cocktailList, setCocktailList] = useState([])

  const searchItem = searchTerm ? searchTerm : 'a'

  const fetchCocktails = async () => {
    setLoading(true)
    const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchItem}`)
    const data = await response.json()
    setCocktailList(data.drinks || []) // <- prevent null
    setLoading(false)
  }

  useEffect(() => {
    fetchCocktails()
  }, [searchTerm])

  return (
    <>
      <NavBar  />
      <Seacrh searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <section>
        <h3>Cocktails:</h3>
        {loading ? (

<div className="loading">
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
</div>
        ) : (
          <div className="all">
            {cocktailList.length > 0 ? (
              cocktailList.map((drink) => (
                <Cards key={drink.idDrink} cocktail={drink} />
              ))
            ) : (
              <p>No cocktails found 🍹</p>
            )}
          </div>
        )}

      </section>

    <footer>
      <div className='f-1'>
        <h2>Winn-<span>Cocktail</span> </h2>
        <p>At Winn-cocktail, we are passionate about the art of mixology 
          and the joy that comes from crafting and savoring exceptional cocktails.</p>
      </div>
       
      <div className='f-2'>
        <h3>Top Courses</h3>
        <ul>
          <li>Mixology Basics</li>
          <li>Spirit Spotlight</li>
          <li>Cocktail Recipes & Techniques</li>
        </ul>
      </div>


      <div className='f-2'>
        <h3>Pages</h3>
        <ul>


          <li>Home</li>
          <li>About</li>
          <li>Training</li>
        </ul>
      </div>

      <div className='f-2'>
        <h3>Contact</h3>
        <ul>
          <li>timipaul7@gmail.com</li>
          <li>timmy</li>
          <li> timmy5575</li>
        </ul>
      </div>
    </footer>
    </>
  )
}

export default App
