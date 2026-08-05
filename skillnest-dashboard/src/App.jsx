import { useState, useEffect } from "react";
import UserContext from "./context/UserContext";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import "./App.css";

const user = {
  name: "Karan Mehta",
  email: "karan@gmail.com",
  program: "Web Development",
};

function App() {
  const [enrolledCount, setEnrolledCount] = useState(0);

  const handleEnroll = (course) => {
    setEnrolledCount((prevCount) => prevCount + 1);
  };

  useEffect(() => {
    console.log(`Enrollment updated. Total courses: ${enrolledCount}`);
  }, [enrolledCount]);

  return (
    <UserContext.Provider value={user}>
      <Navbar user={user} enrolledCount={enrolledCount} />
      <Dashboard user={user} onEnroll={handleEnroll} />
    </UserContext.Provider>
  );
}

export default App;
