/**
 * Interactivity API Store for Todo List
 * This demonstrates how the Interactivity API makes complex state management simple and declarative.
 */
import { store, getContext } from "@wordpress/interactivity";

type Todo = {
	text: string;
	isCompleted: boolean;
	id: number;
};

type Context = {
	todos: Todo[];
	filter: "all" | "active" | "completed";
	newTodo: string;
};

store("todo-interactivity-api", {
	state: {
		get activeCount() {
			const context = getContext<Context>();
			return context.todos.filter((todo) => !todo.isCompleted).length;
		},
		get isFilterAllEnabled() {
			const context = getContext<Context>();
			return context.filter === "all";
		},
		get isFilterActiveEnabled() {
			const context = getContext<Context>();
			return context.filter === "active";
		},
		get isFilterCompletedEnabled() {
			const context = getContext<Context>();
			return context.filter === "completed";
		},
		get isInputEmpty() {
			const context = getContext<Context>();
			return context.newTodo.trim() === "";
		},
		get activeCountText() {
			const context = getContext<Context>();
			const count = context.todos.filter((todo) => !todo.isCompleted).length;
			return count === 1 ? "item left" : "items left";
		},
		get filteredTodos() {
			const context = getContext<Context>();
			if (context.filter === "active") {
				return context.todos.filter((todo) => !todo.isCompleted);
			}
			if (context.filter === "completed") {
				return context.todos.filter((todo) => todo.isCompleted);
			}
			return context.todos;
		},
		get hasTodos() {
			const context = getContext<Context>();
			return context.todos.length > 0;
		},
	},
	actions: {
		addTodo() {
			const context = getContext<Context>();
			const text = context.newTodo.trim();

			context.todos.push({
				text,
				isCompleted: false,
				id: Date.now(),
			});
			context.newTodo = "";
		},
		toggleTodo() {
			const { todo } = getContext<Context & { todo: Todo }>();
			todo.isCompleted = !todo.isCompleted;
		},
		deleteTodo() {
			const context = getContext<Context & { todo: Todo }>();
			context.todos = context.todos.filter((t) => t.id !== context.todo.id);
		},
		setActiveFilter() {
			const ctx = getContext<Context>();
			ctx.filter = "active";
		},
		setCompletedFilter() {
			const ctx = getContext<Context>();
			ctx.filter = "completed";
		},
		setAllFilter() {
			const ctx = getContext<Context>();
			ctx.filter = "all";
		},
		handleInputChange(event: InputEvent) {
			const ctx = getContext<Context>();
			ctx.newTodo = (event.target as HTMLInputElement).value;
		},
	},
});
