import Input from "./Input.jsx";
import { useState } from "react";

function AddTask({ onAddTaskSubmited }) {
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");

	return (
		<div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col mt-6">
			<Input
				type="text"
				placeholder="Digite o título da tarefa"
				value={title}
				onChange={(e) => setTitle(e.target.value)}
			/>
			<Input
				type="text"
				placeholder="Digite a descrição da tarefa"
				value={description}
				onChange={(e) => setDescription(e.target.value)}
			/>
			<button
				onClick={() => {
					if (title.trim() === "" || description.trim() === "") {
						alert("Por favor, preencha todos os campos.");
						return;
					}
					onAddTaskSubmited(title, description);
					setTitle("");
					setDescription("");
				}}
				className="bg-slate-600 p-2 rounded-md text-white"
			>
				Adicionar
			</button>
		</div>
	);
}

export default AddTask;
