import React from 'react';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import {Container,CssBaseline} from '@mui/material';
import ProductList from './components/ProductList';
import ProductDetails from './pages/ProductDetails';

function App(){
  return (
    <Router>
      <CssBaseline/>
      <Container maxWidth="lg" sx={{mt:4,mb:4}}>
        <Routes>
          <Route path="/" element={<ProductList/>}/>
          <Route path="/product/:id" element={<ProductDetails/>}/>
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
