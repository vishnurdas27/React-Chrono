# 🕓 CCBP Timeline — React Project

The **CCBP Timeline** project is a responsive and dynamic React application that visually represents the timeline of learning courses and completed projects using the `react-chrono` library.  
It showcases how React components, props, and conditional rendering can be used together to create an interactive and visually appealing timeline UI.

---

## 🚀 Features

- 📅 **Interactive Timeline View** built using `react-chrono`
- ⏰ **Course Cards** with duration and tags
- 🧩 **Project Cards** with images, visit links, and duration
- 🧭 **Category-based Rendering** — displays different layouts for courses and projects
- 📱 **Fully Responsive Design** optimized for all screen sizes
- 🎨 **Beautiful Icons & Styling** using `react-icons` and custom CSS

---

## ⚙️ Functionality Overview

### 🧭 TimelineView
- Uses the **`Chrono`** component from `react-chrono` to display items.
- Receives a `timelineItemsList` prop containing all course and project data.
- Renders each timeline item based on its `categoryId`:
  - **COURSE** → displays a `CourseTimelineCard`
  - **PROJECT** → displays a `ProjectTimelineCard`

### ⏰ CourseTimelineCard
- Displays course title, description, tags, and duration.
- Uses **`AiFillClockCircle`** from `react-icons` for the clock icon.

### 📅 ProjectTimelineCard
- Displays project title, image, description, and duration.
- Includes a **Visit** button that links to the project URL.
- Uses **`AiFillCalendar`** from `react-icons` for the calendar icon.

---

## 🧠 Concepts Implemented

- React Functional Components
- Props and Conditional Rendering
- External Libraries: `react-chrono`, `react-icons`
- Responsive Layout using Flexbox
- Component-based File Structure
- CSS Styling with custom themes and color palette


