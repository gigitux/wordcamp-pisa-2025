/**
 * Plain JavaScript Todo List Implementation
 *
 * This demonstrates the complexity of managing state and DOM updates manually.
 * Compare this to the Interactivity API version - notice how much more code
 * is needed for the same functionality!
 */

document.addEventListener("DOMContentLoaded", () => {
	const todoContainers = document.querySelectorAll(".todo-plain-js");

	todoContainers.forEach((container) => {
		// State management - we have to manage this ourselves
		let todos = [];
		let currentFilter = "all";

		// DOM element references - we need to query and store these
		const input = container.querySelector("[data-todo-input]");
		const addButton = container.querySelector("[data-todo-add-button]");
		const todoList = container.querySelector("[data-todo-list]");
		const emptyMessage = container.querySelector("[data-todo-empty]");
		const activeCountEl = container.querySelector("[data-todo-active-count]");
		const activeCountTextEl = container.querySelector(
			"[data-todo-active-count-text]",
		);
		const filterButtons = container.querySelectorAll("[data-todo-filter]");

		// Helper function to get active count
		const getActiveCount = () => {
			return todos.filter((todo) => !todo.completed).length;
		};

		// Helper function to get active count text
		const getActiveCountText = () => {
			const count = getActiveCount();
			return count === 1 ? "item left" : "items left";
		};

		// Helper function to get filtered todos
		const getFilteredTodos = () => {
			if (currentFilter === "active") {
				return todos.filter((todo) => !todo.completed);
			}
			if (currentFilter === "completed") {
				return todos.filter((todo) => todo.completed);
			}
			return todos;
		};

		// Function to update the count display
		const updateCount = () => {
			if (activeCountEl) {
				activeCountEl.textContent = getActiveCount();
			}
			if (activeCountTextEl) {
				activeCountTextEl.textContent = getActiveCountText();
			}
		};

		// Function to update the empty message visibility
		const updateEmptyMessage = () => {
			if (emptyMessage) {
				emptyMessage.hidden = todos.length > 0;
			}
		};

		// Function to update filter button states
		const updateFilterButtons = () => {
			filterButtons.forEach((button) => {
				const filter = button.getAttribute("data-todo-filter");
				if (filter === currentFilter) {
					button.classList.add("active");
				} else {
					button.classList.remove("active");
				}
			});
		};

		// Function to update the add button disabled state
		const updateAddButton = () => {
			if (addButton && input) {
				addButton.disabled = input.value.trim() === "";
			}
		};

		// Function to render a single todo item
		const renderTodoItem = (todo) => {
			const li = document.createElement("li");
			li.className = "todo-item";
			if (todo.completed) {
				li.classList.add("completed");
			}
			li.setAttribute("data-todo-id", todo.id);

			const checkbox = document.createElement("input");
			checkbox.type = "checkbox";
			checkbox.className = "todo-checkbox";
			checkbox.checked = todo.completed;
			checkbox.addEventListener("change", () => {
				toggleTodo(todo.id);
			});

			const textSpan = document.createElement("span");
			textSpan.className = "todo-text";
			textSpan.textContent = todo.text;

			const deleteButton = document.createElement("button");
			deleteButton.className = "todo-delete-button";
			deleteButton.textContent = "×";
			deleteButton.setAttribute("aria-label", "Delete todo");
			deleteButton.addEventListener("click", () => {
				deleteTodo(todo.id);
			});

			li.appendChild(checkbox);
			li.appendChild(textSpan);
			li.appendChild(deleteButton);

			return li;
		};

		// Function to render all todos
		const renderTodos = () => {
			if (!todoList) return;

			// Clear existing todos
			todoList.innerHTML = "";

			// Get filtered todos
			const filteredTodos = getFilteredTodos();

			// Render each todo
			filteredTodos.forEach((todo) => {
				const todoElement = renderTodoItem(todo);
				todoList.appendChild(todoElement);
			});

			// Update related UI
			updateCount();
			updateEmptyMessage();
		};

		// Function to add a new todo
		const addTodo = () => {
			if (!input) return;

			const text = input.value.trim();
			if (text === "") return;

			const newTodo = {
				id: Date.now().toString(),
				text: text,
				completed: false,
			};

			todos.push(newTodo);
			input.value = "";
			updateAddButton();
			renderTodos();
		};

		// Function to toggle todo completion
		const toggleTodo = (id) => {
			const todo = todos.find((t) => t.id === id);
			if (todo) {
				todo.completed = !todo.completed;
				renderTodos();
			}
		};

		// Function to delete a todo
		const deleteTodo = (id) => {
			const index = todos.findIndex((t) => t.id === id);
			if (index !== -1) {
				todos.splice(index, 1);
				renderTodos();
			}
		};

		// Function to set filter
		const setFilter = (filter) => {
			currentFilter = filter;
			updateFilterButtons();
			renderTodos();
		};

		// Set up event listeners
		if (addButton) {
			addButton.addEventListener("click", addTodo);
		}

		if (input) {
			input.addEventListener("input", updateAddButton);
			input.addEventListener("keydown", (e) => {
				if (e.key === "Enter") {
					e.preventDefault();
					addTodo();
				}
			});
		}

		filterButtons.forEach((button) => {
			button.addEventListener("click", () => {
				const filter = button.getAttribute("data-todo-filter");
				setFilter(filter);
			});
		});

		// Initialize UI
		updateAddButton();
		updateFilterButtons();
		renderTodos();
	});
});
