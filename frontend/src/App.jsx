import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Table from './components/Table'
import Modal from './components/Modal'

const App = () => {

  const [isModelOpen,setIsModelOpen] = useState(false);
  const [name, setName] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [email, setEmail] = useState("");
  const [salary, setSalary] = useState(0);
  const [status, setStatus] = useState("Active");
  const [job, setJob] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null); // Track which employee is being edited

  const handleAddEmployee = () => {
    // Reset form for new employee
    setEmployeeName("");
    setEmail("");
    setSalary(0);
    setStatus("Active");
    setJob("");
    setEditingEmployee(null);
    setIsModelOpen(true);
  };

  const handleEditEmployee = (employee) => {
    // Pre-populate form with existing employee data
    setEmployeeName(employee.name);
    setEmail(employee.email);
    setSalary(employee.rate);
    setStatus(employee.isactive ? "Active" : "Inactive");
    setJob(employee.job);
    setEditingEmployee(employee);
    setIsModelOpen(true);
    
  };

  return (
    <div className='bg-[#101828] min-h-[100vh] pt-2' >
      <Navbar employeeName={employeeName} setEmployeeName={setEmployeeName} email={email}
      setEmail={setEmail} job={job} setJob={setJob} salary={salary} setSalary={setSalary} status={status} setStatus={setStatus} name={name} setName={setName} onAddEmployee={handleAddEmployee} ></Navbar>
      <Table employeeName={employeeName} setEmployeeName={setEmployeeName} email={email}
      setEmail={setEmail} job={job} setJob={setJob} salary={salary} setSalary={setSalary} status={status} setStatus={setStatus}  name={name} setName={setName}  onAddEmployee={handleAddEmployee} onEditEmployee={handleEditEmployee} ></Table>
      <Modal employeeName={employeeName} setEmployeeName={setEmployeeName} email={email}
      setEmail={setEmail} job={job} setJob={setJob} salary={salary} setSalary={setSalary} status={status} setStatus={setStatus}  isOpen={isModelOpen} onClose={ ()=> setIsModelOpen(false) } editingEmployee={editingEmployee}></Modal>
    </div>
  )
}

export default App