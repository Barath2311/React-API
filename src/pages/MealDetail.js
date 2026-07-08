import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const MealDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMealDetails = async () => {
      try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = await response.json();
        setMeal(data.meals ? data.meals[0] : null);
      } catch (error) {
        console.error("Error fetching meal details", error);
      }
      setLoading(false);
    };
    fetchMealDetails();
  }, [id]);

  if (loading) return <h3 style={{ textAlign: 'center', marginTop: '3rem' }}>Loading recipe...</h3>;
  if (!meal) return <h3 style={{ textAlign: 'center', marginTop: '3rem' }}>Meal not found!</h3>;

  // Extract ingredients and measures dynamically
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients.push(`${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`);
    }
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      {/* Backward Navigation Button */}
      <button 
        onClick={() => navigate(-1)} 
        style={{ padding: '0.5rem 1rem', marginBottom: '1.5rem', background: '#333', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '4px' }}
      >
        &larr; Back to Meals
      </button>

      <h2>{meal.strMeal}</h2>
      <p><strong>Category:</strong> {meal.strCategory} | <strong>Area:</strong> {meal.strArea}</p>
      
      <img src={meal.strMealThumb} alt={meal.strMeal} style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', margin: '1rem 0' }} />

      <h3>Ingredients:</h3>
      <ul>
        {ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3>Instructions:</h3>
      <p style={{ lineHeight: '1.6', whiteSpace: 'pre-line' }}>{meal.strInstructions}</p>
    </div>
  );
};

export default MealDetail;