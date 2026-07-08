import React from 'react';

const About = () => {
  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto', textAlign: 'center', minHeight: '75vh' }}>
      <h2>About MealFinder</h2>
      <p style={{ marginTop: '1rem', lineHeight: '1.6' }}>
        MealFinder is a robust React application built to catalog and search culinary recipes from all over the world. Using the open-source MealDB API, users can quickly look up recipes based on titles, regions, primary categories, or individual letters.
      </p>
    </div>
  );
};

export default About;