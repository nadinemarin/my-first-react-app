
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import EmployeeDetails from './components/EmployeeDetails';
import './App.css';

function App() {
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem('employees');
    return savedEmployees ? JSON.parse(savedEmployees) : [];
  });

  function saveData(data) {
    localStorage.setItem('employees', JSON.stringify(data));
  }

  function addEmployee(employee) {
    const newEmployee = {
      ...employee,
      EmployeeId: Date.now()
    };

    const updatedEmployees = [...employees, newEmployee];
    setEmployees(updatedEmployees);
    saveData(updatedEmployees);
  }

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

          <Route path="/employee" element={
            <>
              <EmployeeForm addEmployee={addEmployee} />
              <EmployeeList employees={employees} />
            </>
          } />

          <Route path="/employees/:id" element={
            <EmployeeDetails employees={employees} />
          } />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
