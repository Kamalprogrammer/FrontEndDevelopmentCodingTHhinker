const course = {
    coursename : "JavaScript Object Distructuring",
    price : "999",
    courseInstructor: "LoveSir"
}

// course.courseInstructor


// annother way to access

// const{courseInstructor} = course //lovesir
const{courseInstructor:Instructor} = course //lovesir

console.log(Instructor)