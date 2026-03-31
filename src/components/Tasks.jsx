import { CheckIcon, ChevronRightIcon, Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

function Tasks({tasks, onDeleteTaskClick, onTaskClick}) {
 const navegate = useNavigate()

  function onSeeDetailsClick(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description)
    navegate(`/task?${query.toString()}`)
  }

  return (
    <ul className="bg-[#63554C] space-y-4 p-3 rounded-md shadow">
      {tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          <button
            onClick={() => onTaskClick(task.id)}
            className={`bg-[#4F4C63] w-full text-left text-white font-medium rounded-md p-2 flex gap-2 ${task.isCompleted && "line-through"} `}
          >
            {task.isCompleted && <CheckIcon />}
            {task.title}
          </button>
          <Button onClick={() => onSeeDetailsClick(task)} >
            <ChevronRightIcon />
          </Button>
          <Button
            onClick={function () {
              onDeleteTaskClick(task.id);
            }}
          >
            <Trash />
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;