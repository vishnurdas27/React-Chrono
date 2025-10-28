import {Chrono} from 'react-chrono'
import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'
import './index.css'

const TimelineView = ({timelineItemsList}) => {
  const items = timelineItemsList.map(each => ({
    title: each.title,
  }))

  return (
    <div className="timeline-container">
      <h1 className="main-heading">
        MY JOURNEY OF <br /> CCBP 4.0
      </h1>
      <div className="chrono-cont">
        <Chrono
          items={items}
          mode="VERTICAL_ALTERNATING"
          theme={{
            primary: '#0b69ff',
            secondary: '#ffffff',
            cardBgColor: '#f5f5f5',
            titleColor: '#000000',
            cardTitleColor: '#0b69ff',
          }}
          cardHeight={300}
        >
          {timelineItemsList.map(each => {
            if (each.categoryId === 'COURSE') {
              return <CourseTimelineCard key={each.id} course={each} />
            }
            return <ProjectTimelineCard key={each.id} project={each} />
          })}
        </Chrono>
      </div>
    </div>
  )
}

export default TimelineView
