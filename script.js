
// โหลดข้อมูลที่เคยบันทึกไว้
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

// เลือก HTML elements
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const studentCount = document.getElementById("studentCount");

const studentId = document.getElementById("studentId");
const studentCode = document.getElementById("studentCode");
const studentName = document.getElementById("studentName");
const studentMajor = document.getElementById("studentMajor");

const formTitle = document.getElementById("formTitle");
const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");

// บันทึกข้อมูลลง Browser
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// แสดงข้อมูลนักศึกษา
function displayStudents() {
    studentList.innerHTML = "";

    students.forEach((student) => {
        const row = document.createElement("tr");

        const codeCell = document.createElement("td");
        codeCell.textContent = student.code;

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const majorCell = document.createElement("td");
        majorCell.textContent = student.major;

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "แก้ไข";
        editButton.className = "edit";
        editButton.addEventListener("click", () => {
            editStudent(student.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "ลบ";
        deleteButton.className = "delete";
        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.append(editButton, deleteButton);

        row.append(codeCell, nameCell, majorCell, actionCell);
        studentList.appendChild(row);
    });

    studentCount.textContent =
        `จำนวนนักศึกษา: ${students.length} คน`;
}

// เพิ่มและแก้ไขข้อมูล
studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = studentId.value;

    if (id) {
        const student = students.find(item => item.id === id);

        if (student) {
            student.code = studentCode.value.trim();
            student.name = studentName.value.trim();
            student.major = studentMajor.value.trim();
        }
    } else {
        const newStudent = {
            id: crypto.randomUUID(),
            code: studentCode.value.trim(),
            name: studentName.value.trim(),
            major: studentMajor.value.trim()
        };

        students.push(newStudent);
    }

    saveStudents();
    displayStudents();
    resetForm();
});

// เตรียมข้อมูลสำหรับแก้ไข
function editStudent(id) {
    const student = students.find(item => item.id === id);

    if (!student) return;

    studentId.value = student.id;
    studentCode.value = student.code;
    studentName.value = student.name;
    studentMajor.value = student.major;

    formTitle.textContent = "แก้ไขข้อมูลนักศึกษา";
    submitButton.textContent = "บันทึกการแก้ไข";
    cancelButton.hidden = false;
}

// ลบข้อมูล
function deleteStudent(id) {
    const confirmDelete = confirm("ต้องการลบข้อมูลนี้หรือไม่?");

    if (!confirmDelete) return;

    students = students.filter(item => item.id !== id);

    saveStudents();
    displayStudents();
    resetForm();
}

// ล้างแบบฟอร์ม
function resetForm() {
    studentForm.reset();
    studentId.value = "";

    formTitle.textContent = "เพิ่มข้อมูลนักศึกษา";
    submitButton.textContent = "เพิ่มข้อมูล";
    cancelButton.hidden = true;
}

// ปุ่มยกเลิกการแก้ไข
cancelButton.addEventListener("click", resetForm);

// เริ่มต้นแสดงข้อมูล
displayStudents();
