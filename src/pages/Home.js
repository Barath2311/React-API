import React, { useState, useEffect } from 'react';
import SearchFilters from '../Components/SearchFilters';
import MealCard from '../Components/MealCard';

const Home = () => {
  const [meals, setMeals] = useState([]);
  const [criteria, setCriteria] = useState('s'); // Default: search by name
  const [query, setQuery] = useState('Arrabiata'); // Default standard view
  const [loading, setLoading] = useState(false);

  const fetchMeals = async () => {
    setLoading(true);
    let url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;

    if (criteria === 'f') {
      url = `https://www.themealdb.com/api/json/v1/1/search.php?f=${query || 'a'}`;
    } else if (criteria === 'c') {
      url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${query}`;
    } else if (criteria === 'a') {
      url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${query}`;
    }

    try {
      const response = await fetch(url);
      const data = await response.json();
      setMeals(data.meals || []);
    } catch (error) {
      console.error("Error fetching data from MealDB", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  return (
    <div style={{ padding: '2rem', minHeight: '80vh' }}>
      <h1 style={{ textAlign: 'center' }}>Explore Delicious Recipes</h1>
      <SearchFilters 
        criteria={criteria} 
        setCriteria={setCriteria} 
        query={query} 
        setQuery={setQuery} 
        onSearch={fetchMeals} 
      />
      
      {loading ? (
        <h3 style={{ textAlign: 'center' }}>Loading meals...</h3>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', marginTop: '2rem' }}>
          {meals.length > 0 ? (
            meals.map(meal => <MealCard key={meal.idMeal} meal={meal} />)
          ) : (
            <p style={{ textAlign: 'center', gridColumn: '1/-1' }}>No meals found. Try a different query!</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;