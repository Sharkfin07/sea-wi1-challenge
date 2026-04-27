const todoInput = document.querySelector("#todo-input");
const addButton = document.querySelector("#add-btn");
const todoList = document.querySelector("#todo-list");

function addTask() {
	const taskValue = todoInput.value.trim();

	if (!taskValue) {
		return;
	}

	const listItem = document.createElement("li");
	listItem.textContent = taskValue;

	todoList.appendChild(listItem);
	todoInput.value = "";
	todoInput.focus();
}

addButton.addEventListener("click", addTask);

todoInput.addEventListener("keydown", (event) => {
	if (event.key === "Enter") {
		addTask();
	}
});

todoList.addEventListener("click", (event) => {
	if (event.target.tagName === "LI") {
		event.target.classList.toggle("completed");
	}
});
