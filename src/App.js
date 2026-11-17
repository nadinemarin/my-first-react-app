
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import EmployeeForm from './components/EmployeeForm';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav>
          <Link to="/">Home</Link> |{' '}
          <Link to="/about">About</Link> |{' '}
          <Link to="/contact">Contact</Link> |{' '}
          <Link to="/employee">Add Employee</Link>
        </nav>

        <Routes>
          <Route path="/" element={<h1>Welcome to My First React Website!</h1>} />
          <Route path="/about" element={<h1>About This Website</h1>} />
          <Route path="/contact" element={<h1>Contact Page</h1>} />
          <Route path="/employee" element={<EmployeeForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
