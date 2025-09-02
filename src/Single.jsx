import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Single.css";


const Single = () => {
  const { id } = useParams();
  const [drink, setDrink] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDrink = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await res.json();
        setDrink(data.drinks ? data.drinks[0] : null);
      } catch (err) {
        console.error("Error fetching cocktail:", err);
      }
      setLoading(false);
    };
    fetchDrink();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!drink) return <p>No cocktail found 😢</p>;

  return (
    <div className="single">
      <div><img src={drink.strDrinkThumb} alt={drink.strDrink} /></div>
      <div className="s2">
      <h2>{drink.strDrink}</h2>
      <p><strong>Category:</strong> {drink.strCategory}</p>
      <p><strong>Glass:</strong> {drink.strGlass}</p>
      <p>{drink.strInstructions}</p>
      </div>
      

    </div>
  );
};

export default Single;
