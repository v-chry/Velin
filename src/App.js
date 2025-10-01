import './App.css';
import Navbar from './components/navbar/navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Shopcategory from './pages/Shopcategory';
import Product from './pages/Product';
import LoginSignup from './pages/LoginSignup';
import Footer from './components/Footer/Footer';

function App() {
  return (

    <div>
      <BrowserRouter>
        
        <Navbar/>
        <Routes>
          <Route path='/' element={<Shop/>}/>
          <Route path='/mens' element={<Shopcategory category='Men'/>}/>
          <Route path='/womens' element={<Shopcategory category='Women'/>}/>
          <Route path='/marvel' element={<Shopcategory category='Marvel'/>}/>
          <Route path="/product" element={<Product/>}/>
          <Route path=":productId" element={<Product/>}/>

          
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/Login' element={<LoginSignup/>}/>
        </Routes>

        <Footer/>

      </BrowserRouter>
    </div>

  );
}

export default App;
