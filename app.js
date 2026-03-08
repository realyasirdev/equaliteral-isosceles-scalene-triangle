 let side1 = Number(prompt("Enter length of side 1:"));
 let side2 = Number(prompt("Enter length of side 2:"));
 let side3 = Number(prompt("Enter length of side 3:"));
 if (side1 + side2 > side3 && side1 + side3 > side2 && side2 + side3 > side1) {
     if (side1 === side2 && side2 === side3) {
         console.log("This is an Equilateral Triangle.");
         alert("Equilateral: All sides are equal!");
     }
     else if (side1 === side2 || side1 === side3 || side2 === side3) {
         console.log("This is an Isosceles Triangle.");
         alert("Isosceles: Two sides are equal!");
     }
     else {
         console.log("This is a Scalene Triangle.");
         alert("Scalene: All sides are different!");
     }
 }
 else {
     alert("Invalid Triangle: These sides cannot form a triangle.");
}