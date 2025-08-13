import React, { useState } from 'react';
import './style.css';

export default function App() {
  const [tasks, setTasks] = useState({
    todo: [],
    doing: [],
    done: []
  });
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim()) {
      setTasks(prev => ({
        ...prev,
        todo: [...prev.todo, newTask]
      }));
      setNewTask("");
    }
  };

  const moveTask = (from, to, index) => {
    const task = tasks[from][index];
    setTasks(prev => {
      const newFrom = [...prev[from]];
      newFrom.splice(index, 1);
      return {
        ...prev,
        [from]: newFrom,
        [to]: [...prev[to], task]
      };
    });
  };

  const columns = [
    { key: "todo", title: "A Fazer" },
    { key: "doing", title: "Fazendo" },
    { key: "done", title: "Feito" }
  ];

  return (
    <div className="board">
      <div className="add-task">
        <input
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          placeholder="Nova tarefa"
        />
        <button onClick={addTask}>Adicionar</button>
      </div>
      <div className="columns">
        {columns.map(col => (
          <div key={col.key} className="column">
            <h2>{col.title}</h2>
            {tasks[col.key].map((task, idx) => (
              <div key={idx} className="task">
                {task}
                <div className="actions">
                  {col.key !== "todo" && (
                    <button onClick={() => moveTask(col.key, "todo", idx)}>←</button>
                  )}
                  {col.key !== "done" && (
                    <button onClick={() => moveTask(col.key, "done", idx)}>→</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
