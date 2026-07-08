import React from 'react';
import { Link } from 'react-router-dom';

const MealCard = ({ meal }) => {
  return (
    <div 
      className="glass-panel animate-fade" 
      style={{ 
        borderRadius: 'var(--radius-lg)', 
        overflow: 'hidden', 
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = '0 12px 20px rgba(0,0,0,0.4)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <Link to={`/meal/${meal.idMeal}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
          <img 
            src={meal.strMealThumb} 
            alt={meal.strMeal} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        </div>
        <div style={{ padding: '1.25rem' }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', fontWeight: '600', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: '#fff' }}>
            {meal.strMeal}
          </h4>
          <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '20px', color: 'var(--text-muted)' }}>
            View Recipe →
          </span>
        </div>
      </Link>
    </div>
  );
};

export default MealCard;