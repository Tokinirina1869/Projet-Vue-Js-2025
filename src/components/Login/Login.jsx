import React from 'react';
import './Login.css';

const Liste = () => {
  const employees = [
    { id: 1, name: 'youa#', empId: 'youa#222', department: 'Logistic' },
    { id: 2, name: 'adi', empId: 'adi113', department: 'Database' },
    { id: 3, name: 'khali', empId: 'kh112', department: 'Database' },
    { id: 4, name: 'Latif', empId: 'latif111', department: 'IT' },
    { id: 5, name: 'mua', empId: 'mua3111', department: 'IT' },
  ];

  return (
    <div className="attendance-container">
      <h1>Manage Attendance</h1>
      <h2>Mark Attendance for 2025-01-24</h2>
      
      <table className="attendance-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Emp Id</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(employee => (
            <tr key={employee.id}>
              <td>{employee.name}</td>
              <td>{employee.empId}</td>
              <td>{employee.department}</td>
              <td>
                <select className="attendance-select">
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Liste;
