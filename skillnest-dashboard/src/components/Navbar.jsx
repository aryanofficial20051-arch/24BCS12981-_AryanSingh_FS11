function Navbar({ user, enrolledCount }) {
  return (
    <header className="navbar">
      <h1>SkillNest - Online Learning Platform</h1>
      <div className="navbar-info">
        <span>Welcome, {user.name}</span>
        <span>
          Program: {user.program} &nbsp;|&nbsp; Enrolled: {enrolledCount}{" "}
          course{enrolledCount === 1 ? "" : "s"}
        </span>
      </div>
    </header>
  );
}

export default Navbar;
