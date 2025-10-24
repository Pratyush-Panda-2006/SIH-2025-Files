import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Classifier from './Classifier'; 
import DetailsPage from './Details';   

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Classifier />} />
        <Route path="/details/:breedId" element={<DetailsPage />} />
      </Routes>
    </Router>
  );
}

export default App;