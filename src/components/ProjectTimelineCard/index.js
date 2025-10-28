import {AiFillCalendar} from 'react-icons/ai'
import './index.css'

const ProjectTimelineCard = ({project}) => (
  <div className="project-card">
    <img src={project.imageUrl} alt="project" className="project-img" />
    <h3 className="project-title">{project.projectTitle}</h3>
    <p className="project-desc">{project.description}</p>

    <div className="duration-cont">
      <AiFillCalendar className="icon" />
      <p className="project-duration">{project.duration}</p>
    </div>

    <a
      href={project.projectUrl}
      target="_blank"
      rel="noreferrer"
      className="project-link"
    >
      Visit
    </a>
  </div>
)

export default ProjectTimelineCard
