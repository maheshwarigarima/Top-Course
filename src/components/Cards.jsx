import React from 'react'
import Card from './Card'
import { useState } from 'react'
const Cards = (props) => {
  let courses = props.courses;
  let category = props.category;
let allCourses = [];
const [likedCourses , setLikedCourses]  = useState([]);
// it return you a list of all courses receving from api response
const getCourses = () => {
  if(category === 'All'){

  Object.values(courses).forEach(array => {
array.forEach((courseData) => {
allCourses.push(courseData);
})
})
return allCourses;
}
  else {
  return courses[category];
}
}

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
      {
         getCourses().map((course) => {
       return <Card key={course.id} course={course} likedCourses={likedCourses} setLikedCourses={setLikedCourses} />
       
        
 } )
}
    </div>
  )
}

export default Cards


