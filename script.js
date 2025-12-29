function cElement(v) {
  return document.createElement(v);
}

let btn = document.getElementById("btn");
let rnum = document.getElementById("rnum");
let sdetails = document.getElementById("sdetails");
let smarks = document.getElementById("smarks");
let stotal = document.getElementById("stotal");

let subjects = ["Telugu", "Hindi", "English", "Maths", "Science", "Social"];

// YOUR GITHUB RAW API
const API_URL =
  "https://raw.githubusercontent.com/pgvsk7890/ResultPortalJson/main/data.json";

btn.addEventListener("click", () => {

  let rollNo = rnum.value.trim();

  sdetails.innerHTML = "";
  smarks.innerHTML = "";
  stotal.innerHTML = "";

  if (!rollNo) {
    sdetails.textContent = "Enter roll number";
    return;
  }

  fetch(API_URL)
    .then(res => {
      if (!res.ok) throw new Error("Network error");
      return res.json();
    })
    .then(students => {

      if (!students[rollNo]) {
        sdetails.textContent = "Student not found";
        return;
      }

      let reqStudent = students[rollNo];

      // ===== Student Details =====
      let name = cElement("p");
      let cls = cElement("p");
      let roll = cElement("p");

      name.innerHTML = `<b>Name:</b> ${reqStudent.name}`;
      cls.innerHTML = `<b>Class:</b> ${reqStudent.class}`;
      roll.innerHTML = `<b>Roll Number:</b> ${rollNo}`;

      sdetails.append(name, cls, roll);

      // ===== Marks Table =====
      let table = cElement("table");
      table.border = "1";
      table.style.borderCollapse = "collapse";
      table.style.width = "60%";

      let head = cElement("tr");
      ["Subject", "Marks", "Grade"].forEach(text => {
        let th = cElement("th");
        th.textContent = text;
        head.append(th);
      });
      table.append(head);

      for (let i = 0; i < subjects.length; i++) {
        let tr = cElement("tr");

        let tdSub = cElement("td");
        tdSub.textContent = subjects[i];

        let tdMarks = cElement("td");
        tdMarks.textContent = reqStudent.marks[i];

        let tdGrade = cElement("td");
        tdGrade.textContent = reqStudent.grades[i];

        tr.append(tdSub, tdMarks, tdGrade);
        table.append(tr);
      }

      smarks.append(table);

      // ===== Totals =====
      let total = cElement("p");
      total.innerHTML = `<b>Total Marks:</b> ${reqStudent.totalMarks}`;

      let gpa = cElement("p");
      gpa.innerHTML = `<b>GPA:</b> ${reqStudent.gpa}`;

      let per = cElement("p");
      per.innerHTML = `<b>Percentage:</b> ${reqStudent.percentage}%`;

      stotal.append(total, gpa, per);
    })
    .catch(err => {
      console.error(err);
      sdetails.textContent = "Unable to load result";
    });
});
