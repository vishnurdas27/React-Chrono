import {AiFillClockCircle} from 'react-icons/ai'
import './index.css'

const CourseTimelineCard = ({course}) => (
  <div className="course-card">
    <h3 className="course-title">{course.courseTitle}</h3>
    <p className="course-desc">{course.description}</p>

    <div className="duration-cont">
      <AiFillClockCircle className="icon" />
      <p className="course-duration">{course.duration}</p>
    </div>

    <ul className="tags-list">
      {course.tagsList.map(tag => (
        <li key={tag.id} className="tag-item">
          <p>{tag.name}</p>
        </li>
      ))}
    </ul>
  </div>
)

export default CourseTimelineCard
