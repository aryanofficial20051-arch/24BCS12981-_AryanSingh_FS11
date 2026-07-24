function LeaveForm({ employee }) {
  return (
    <div>
      <h1>Leave Request Form</h1>
      <p>Employee Name : {employee.name}</p>
      <p>Employee Department : {employee.department}</p>
      <p>Available Leave Balance : {employee.availableLeaveBalance}</p>
    </div>
  )
}

function EmployeeSection({ employee }) {
  return (
    <div>
      <LeaveForm employee={employee} />
    </div>
  )
}

function Dashboard({ employee }) {
  return (
    <div>
      <EmployeeSection employee={employee} />
    </div>
  )
}

function App() {
  const employee = {
    name: "Rahul",
    department: "IT",
    availableLeaveBalance: 10,
  }

  return (
    <div>
      <Dashboard employee={employee} />
    </div>
  )
}

export default App