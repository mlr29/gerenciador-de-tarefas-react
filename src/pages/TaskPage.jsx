import { ChevronLeft, ChevronLeftIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Title from "../components/Title";

function TaskPage() {
const navigate = useNavigate();

	const query = new URLSearchParams(window.location.search);
	const title = query.get("title");
	const description = query.get("description");

	return (
		<div className="w-screen  h-screen  bg-slate-500 flex justify-center p-6">
			<div className="w-[500px] space-y-4">
				<div className="flex justify-center relative mb-6">
                    <button onClick={() => navigate(-1)} className="absolute left-0 top-0 bottom-0 text-slate-100">
                        <ChevronLeftIcon />
                    </button>
					<Title>
						Detalhes da Tarefa
					</Title>
				</div>
				<div className="bg-slate-200 p-4 rounded-md">
					<h2 className="text-xl text-slate-600 font-bold">{title}</h2>
					<p className="text-slate-600">{description}</p>
				</div>
			</div>
		</div>
	);
}

export default TaskPage;
