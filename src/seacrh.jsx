import React from 'react'


const Seacrh = ({searchTerm, setSearchTerm})  => {
  return (
      <div className='search'>
       <form >
      <div className='fd'>
        <label > Search for your favourite <span>cocktail</span></label>
        <br />
        <input type="text" 
        value={searchTerm} 
        onChange={(e)=> setSearchTerm(e.target.value)}/>
      </div>
      </form>

    </div>
  )
}

export default Seacrh