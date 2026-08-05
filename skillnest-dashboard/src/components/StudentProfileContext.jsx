import useUser from "../hooks/useUser";

function StudentProfileContext() {
  const user = useUser();

  return (
    <div className="student-profile">
      <h4>Student Details</h4>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Program: {user.program}</p>
    </div>
  );
}

export default StudentProfileContext;
