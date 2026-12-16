import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';
import Habits from './pages/Habits';
import Goals from './pages/Goals';
import Analytics from './pages/Analytics';
import Admin from './pages/Admin';
import Navbar from './components/Navbar';

function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/expenses" element={<Expenses />} />
      <Route path="/habits" element={<Habits/>}/>
      <Route path="/goals" element={<Goals/>}/>
      <Route path="/analytics" element={<Analytics/>}/>
      <Route path="/admin" element={<Admin/>}/>
    </Routes>
    </>
  );
}

export default App;