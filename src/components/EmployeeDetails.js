
import React from 'react';
import { useParams, Link } from 'react-router-dom';

function EmployeeDetails(props) {
  const { id } = useParams();

  const employee = props.employees.find(
    (employee, index) =>
      String(employee.EmployeeId ?? index) === id
  );

  if (!employee) {
    return <h2>Employee not found.</h2>;
  }

  return (
    <div className="employee-form">
      <h1>Employee Details</h1>

      <p>Name: {employee.name}</p>
      <p>Email: {employee.email}</p>
      <p>Job Title: {employee.title}</p>
      <p>Department: {employee.department}</p>

      <Link to="/employee">Back to Employee List</Link>
    </div>
  );
}

export default EmployeeDetails;
