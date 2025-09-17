// Gauge student marks
// A > 79, B: 60-79, C: 49-59, D: 40-49, E < 40

// Function to calculate grade
function calculateGrade(marks) {
  // Check  input (0-100)
  if (marks < 0 || marks > 100) {
    return "Invalid input. Marks must be 0-100.";
  }
  // Grade A for marks > 79
  else if (marks > 79) {
    return "Grade: A";
  }
  // Grade B for marks > (60-79)
  else if (marks >= 60) {
    return "Grade: B";
  }
  // Grade C for marks > (49-59)
  else if (marks >= 49) {
    return "Grade: C";
  }
  // Grade D for marks (40-49)
  else if (marks >= 40) {
    return "Grade: D";
  }
  // Grade E for marks < 40
  else {
    return "Grade: E";
  }
}

// Enter marks 
let marks = 5;

// Print grade
console.log(calculateGrade(marks));