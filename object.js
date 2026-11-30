const studentinfo = {
  name: "king",
  age: 23,
  department: "ECE",
  cgpa: 3.5 ,
  isRegistered: true,
};
// Updated cgpa of studentinfo object
studentinfo.cgpa = 3.8;
// Add new property to studentinfo object
studentinfo.email = "king@example.com";
function displayStudent(name, age, department, cgpa, isRegistered, email) {

  console.log("Name:", name);
  console.log("Age:", age);
  console.log("Department:", department);
  console.log("CGPA:", cgpa);
  console.log("Is Registered:", isRegistered);
  console.log("Email:", email);
}
displayStudent(studentinfo.name, studentinfo.age, studentinfo.department, studentinfo.cgpa, studentinfo.isRegistered, studentinfo.email);