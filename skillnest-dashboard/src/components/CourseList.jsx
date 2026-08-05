import StudentProfilePropDrilling from "./StudentProfilePropDrilling";
import StudentProfileContext from "./StudentProfileContext";

const courses = [
  { id: 1, name: "React Basics", price: 999 },
  { id: 2, name: "Node.js Essentials", price: 1199 },
  { id: 3, name: "UI/UX Design", price: 799 },
];

function CourseList({ user, onEnroll }) {
  return (
    <div className="course-list">
      {courses.map((course) => (
        <div className="course-card" key={course.id}>
          <span className="course-name">{course.name}</span>
          <span className="course-price">₹{course.price}</span>
          <button onClick={() => onEnroll(course)}>Enroll</button>
        </div>
      ))}

      <div className="profile-comparison">
        <div>
          <h3>Prop Drilling Version</h3>
          <p className="hint">
            user passed App → Dashboard → CourseCatalog → CourseList →
            StudentProfile
          </p>
          <StudentProfilePropDrilling user={user} />
        </div>

        <div>
          <h3>Context API Version</h3>
          <p className="hint">
            user read directly from UserContext via the useUser() hook -
            no props involved
          </p>
          <StudentProfileContext />
        </div>
      </div>
    </div>
  );
}

export default CourseList;
