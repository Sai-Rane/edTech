import React from "react";
import { courses } from "../../utils/CoursesObject";
import "./Courses.css";

const Courses = () => {
  return (
    <div className="courses-wrp">
      <div className="courses-ttl">All Courses</div>
      <div className="course-wrp">
        {courses.map((course) => (
          <div key={course.title} className="course-card">
            <img
              src={course.img}
              alt="courseimg"
              height={200}
              width={"100%"}
              style={{ borderRadius: "8px" }}
            />
            <div>{course.title}</div>
            <div className="course-desc">{course.description}</div>
            <div className="course-card-bottom">
              <div className="course-price">{course.price}</div>
              <button>{course.btnName}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
