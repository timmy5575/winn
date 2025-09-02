import { Link } from "react-router-dom";
import './cards.css'

const Cards = ({ cocktail }) => {
  const { idDrink, strDrink, strDrinkThumb, strCategory, strGlass } = cocktail;
  return (

     <article className='cd '> 
          <img src={strDrinkThumb} alt={strDrink} className='ima' />
          <div className='ima2'>
      <p><strong>{strDrink}</strong></p>
      <p> <span className='Category'>Category:</span> {strCategory}</p>
      <p> <span className='Category'>Serving glass:</span> {strGlass}</p>
              <Link to={`/single/${idDrink}`}>
          <button className="order">More Details</button>
        </Link>
          </div>

     </article>
  )
}



export default Cards