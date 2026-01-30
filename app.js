
const students = [
    {
        id : 21,
        name : "Ali",
        semesters : [
            [82, 69, 45, 88, 91],
            [65, 59, 95, 78, 41],
            [62, 97, 75, 68, 71],
            [72, 89, 65, 98, 69],
            [72, 88, 87, 78, 59],
        ]
    },

    {
        id : 22,
        name : "Ahmed",
        semesters : [
            [72, 38, 47, 48, 59],
            [45, 19, 11, 58, 41],
            [22, 97, 75, 60, 51],
            [31, 39, 57, 66, 69],
            [32, 68, 27, 48, 49],
        ]
    },

    {
        id : 23,
        name : "Muzammil",
        semesters : [
            [92, 89, 57, 86, 89],
            [65, 79, 80, 69, 91],
            [62, 97, 95, 68, 71],
            [72, 89, 65, 98, 79],
            [82, 98, 87, 98, 53],
        ]
    },

    {
        id : 24,
        name : "Arfat",
        semesters : [
            [72, 49, 65, 98, 59],
            [65, 67, 90, 78, 41],
            [62, 89, 88, 58, 71],
            [72, 58, 78, 79, 69],
            [72, 47, 69, 78, 70],
        ]
    },

    {
        id : 25,
        name : "Hanzla",
        semesters : [
            [72, 49, 66, 34, 50],
            [55, 49, 29, 68, 66],
            [62, 97, 75, 68, 71],
            [32, 89, 55, 98, 69],
            [32, 43, 44, 58, 59],
        ]
    },

]

const calculateGrade = (percentage) => {
     if(percentage >= 80) return "A";
     if(percentage >= 70) return "B";
     if(percentage >= 60) return "C";
     if(percentage >= 50) return "D";
     return "Fail";

}

let tbody = document.querySelector("#resulttable tbody");

const rows = students.map(student => {
  let allMarks = student.semesters.flat();
  let obtainedMarks = allMarks.reduce((sum , m) => sum + m, 0);
  let totalMarks = allMarks.length * 100;
  let percentage = (obtainedMarks / totalMarks) * 100;
  let grade = calculateGrade(percentage);


  return `<tr>
          <td>${student.id}</td>
          <td>${student.name}</td>
          <td>${obtainedMarks}</td>
          <td>${percentage.toFixed(2)}%</td>
          <td><span class="grade ${grade}">${grade}</span></td>
        </tr>`;
      })
      .join("");

    tbody.innerHTML = rows;


  