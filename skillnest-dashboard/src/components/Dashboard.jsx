import CourseCatalog from "./CourseCatalog";

function Dashboard({ user, onEnroll }) {
  return (
    <main className="dashboard">
      <CourseCatalog user={user} onEnroll={onEnroll} />
    </main>
  );
}

export default Dashboard;
