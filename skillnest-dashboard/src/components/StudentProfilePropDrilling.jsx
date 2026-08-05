function StudentProfilePropDrilling({ user }) {
  return (
    <div className="student-profile">
      <h4>Student Details</h4>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Program: {user.program}</p>
    </div>
  );
}

export default StudentProfilePropDrilling;
