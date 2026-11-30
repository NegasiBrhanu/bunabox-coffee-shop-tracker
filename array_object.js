const students = [
  { name: 'Alice',
     age: 20, 
     department: 'ECE',
     cgpa: 3.8 },
  { name: 'Bob',
     age: 22, 
     department: 'MCE', 
     cgpa: 3.5 },
  { name: 'Charlie',
     age: 21, 
     department: 'CSE', 
     cgpa: 3.9 },
  { name: 'David',
     age: 23, 
     department: 'EEE', 
     cgpa: 3.6

   }
];
let totalExcellentCount = 0;
for (let i = 0; i < students.length; i++) {
  console.log("Name:", students[i].name);
  console.log("Department:", students[i].department);
  console.log("CGPA:", students[i].cgpa);
  
  if (students[i].cgpa > 3.5) {
     console.log("Excellent student:", students[i].name);
     console.log("-------------------");
     totalExcellentCount++;
   }
}
console.log("Total excellent students:", totalExcellentCount);