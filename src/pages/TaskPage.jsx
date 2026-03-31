import { ChevronLeftIcon } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Title from "../components/Title";

function TaskPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");
  return (
    <div className="h-screen w-screen bg-[#588E54] p-6">
      <main className="w-[500px] space-y-4 m-auto">
        <div className="flex justify-center relative mb-6">
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 bottom-0 text-slate-100"
          >
            <ChevronLeftIcon />
          </button>
          <Title>Detalhes da Tarefa</Title>
        </div>
        <div className="bg-[#63554C] p-4 rounded-md">
          <h1 className="text-xl text-slate-100 font-bold">{title}</h1>
          <p className="text-slate-100">{description}</p>
        </div>
      </main>
    </div>
  );
}

export default TaskPage;