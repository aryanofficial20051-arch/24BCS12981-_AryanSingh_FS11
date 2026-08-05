import CourseList from "./CourseList";

function CourseCatalog({ user, onEnroll }) {
  return (
    <section className="course-catalog">
      <h2>Course Catalog</h2>
      <CourseList user={user} onEnroll={onEnroll} />
    </section>
  );
}

export default CourseCatalog;
