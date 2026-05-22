import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import UserHome from './pages/UserHome';
import AdminPage from './pages/AdminPage';
import Shop from './pages/Shop';
import Medicines from './pages/Medicines';
import MedicineDetail from './pages/MedicineDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import Prescriptions from './pages/Prescriptions';
import Login from './pages/Login';
import Register from './pages/Register';
import Pages from './pages/Pages';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import './App.css';

function App() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col text-gray-800">
      <Navbar />
      <main className="relative flex-1">
        <div className={`absolute inset-0 z-0 ${isHomePage ? 'bg-white' : 'bg-gray-50'}`} aria-hidden />
        <div className="relative z-10 min-h-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<UserHome />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/medicines" element={<Medicines />} />
            <Route path="/medicine/:id" element={<MedicineDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/prescriptions" element={<Prescriptions />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/pages" element={<Pages />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
