const form = document.getElementById("student-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");
const list = document.getElementById("student-list");
let students = JSON.parse(localStorage.getItem("students") || "[]");
function displayStudents() {
	list.innerHTML = "";
		students.forEach(student => {
	const item = document.createElement("li");
		item.textContent = student.name + " – " + student.email;
		list.appendChild(item);
});
}
form.addEventListener("submit", function(event) {
		event.preventDefault();
		const result = validateStudent(nameInput.value, emailInput.value);
		message.textContent = result.message;
		if (!result.valid) return;
			students.push({
			name: nameInput.value.trim(),
		email: emailInput.value.trim()
});
localStorage.setItem("students", JSON.stringify(students));
displayStudents();
form.reset();
});
displayStudents();