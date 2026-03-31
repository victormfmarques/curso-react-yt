import { useState } from "react";
import Input from "./Input";

function AddTask({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  return (
    <div className="bg-[#63554C] space-y-4 p-3 rounded-md mt-5 shadow flex flex-col">
      <Input
        type="text"
        placeholder="Título da tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Input
        type="text"
        placeholder="Descrição da tarefa"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button
        onClick={() => {
          // VERIFICAR SE O TITLE E O DESCRIPTION ESTÃO PREENCHIDOS
          if (!title.trim() || !description.trim()) {
           return alert("Preencha todos os campos da tarefa!")
          } else {
            onAddTaskSubmit(title, description);
            setTitle("");
            setDescription("");
          }
        }}
        className="bg-[#4F4C63] text-white rounded-md px-4 py-2 font-medium"
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTask;
