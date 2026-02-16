var name =prompt("Enter your Name")
var rollno =prompt("Enter yout Rollno ")
var num1 = +prompt("Enter Your Obtained Marks")
var num2 = +prompt("Enter Total Marks")
var Percentage = (num1/num2 * 100)

 if (Percentage  >= 90 && Percentage  <= 100) {
    grade = "A+";
  } else if (Percentage  >= 80) {
    grade = "A";
  } else if (Percentage  >= 70) {
    grade = "B";
  } else if (Percentage  >= 60) {
    grade = "C";
  } else if (Percentage  >= 50) {
    grade = "D";
  } else if (Percentage  >= 0) {
    grade = "F (Fail)";
  } else {
    alert("Invalid marks entered!");
  }

  if (grade) {
    alert("Your Name " + name + "\nYour RollNo " + rollno +  "\nYour Percentage : " + Percentage  + "\nYour Grade: " + grade);
  }