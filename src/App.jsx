import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import Task from "./components/Task";
import Title from "./components/Title";

function App() {
	const [task, setTask] = useState(
		JSON.parse(localStorage.getItem("tasks")) || []
	);

	useEffect(() => {
		localStorage.setItem("tasks", JSON.stringify(task));
	}, [task]);

	useEffect(() => {
		const fetchTasks = async () => {
			const response = await fetch(
				"https://jsonplaceholder.typicode.com/todos?_limit=5",
				{ method: "GET" }
			);

			const data = await response.json();

			setTask(data);
		};

		fetchTasks();
	}, []);

	function onTaskClicked(id) {
		const newTasks = task.map((task) => {
			if (task.id === id) {
				return { ...task, completed: !task.completed };
			}
			return task;
		});
		setTask(newTasks);
	}

	function onTaskDeleted(id) {
		const newTasks = task.filter((task) => task.id !== id);
		setTask(newTasks);
	}

	function onAddTaskSubmited(title, description) {
		const newTask = {
			id: task.length + 1,
			title: title,
			description: description,
			completed: false,
		};
		setTask([...task, newTask]);
	}

	return (
		<div className="w-screen  h-screen  bg-slate-500 flex justify-center p-6">
			<div className="w-[500px] space-y-4">
				<Title className="text-3xl text-slate-100 font-bold text-center">
					Gerenciador de Tarefas
				</Title>
				<AddTask onAddTaskSubmited={onAddTaskSubmited} />
				<Task
					task={task}
					onTaskClick={onTaskClicked}
					onTaskDeleted={onTaskDeleted}
				/>
			</div>
		</div>
	);
}

export default App;
