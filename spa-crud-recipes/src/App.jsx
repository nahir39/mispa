import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import NavbarMain from './components/NavbarMain';
import Footer from './components/Footer';
import Home from './pages/Home';
import RecipeDetail from './pages/RecipeDetail';
import RecipeFormPage from './pages/RecipeFormPage';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <NavbarMain />
        <Container className="my-4 flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/crear" element={<RecipeFormPage />} />
            <Route path="/editar/:id" element={<RecipeFormPage />} />
            <Route path="/receta/:id" element={<RecipeDetail />} />
          </Routes>
        </Container>
        <Footer />
      </div>
    </Router>
  );
}

export default App;