import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("tasks")) || []);
  const [input, setInput] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState ("all");

  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  function addTask() {
    if(input === "") return;
    setTasks([
      ...tasks, 
      { text: input, completed: false}
    ]);
    setInput("");
  }

  function deleteTask(index) {
    setTasks(tasks.filter((task, i) => i !== index));
  }

  function startEdit(index) {
    setEditingIndex(index);
    setEditText(tasks[index].text);
  }

  function saveEdit(index) {
    const updatedTasks = tasks.map((task, i) => {
      if(i === index) {
        return {
          ...task,
          text: editText
        }
      }
      return task;
    });
    setTasks(updatedTasks);
    setEditingIndex(null);
  }

  function toggleTask(index) {
    setTasks(
      tasks.map((task, i) => {
        if(i === index){
          return{
            ...task,
            completed: !task.completed
          }
        }
        return task;
      })
    );
  }

  const filteredTasks = tasks.filter(task => {
    if(filter === "active"){
      return !task.completed;
    }
    if(filter === "completed"){
      return task.completed;
    }
    return true;
  });

  return (
    <div className="container">

      <h1>Todo List</h1>

      <input
        type="text"
        placeholder="Add a new task..."
        value = {input}
        onChange = {(e) => setInput(e.target.value)}
        onKeyDown = {(e) => {
          if (e.key === "Enter") {
            addTask();
          }
        }}
      />

      <button onClick = {addTask}>Add</button>

      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <p>
        {
          tasks.filter(task => !task.completed).length
        } tasks remaining
      </p>

      <ul>

        {filteredTasks.length === 0 ? (
          <p>No tasks fofund</p>
        ) : (

          filteredTasks.map((task, index) => (
            <li key = {index}>

              <input
                type = "checkbox"
                checked = {task.completed}
                onChange = {() => toggleTask(index)}
              />

              {editingIndex === index ? (
                <input
                  value = {editText}
                  onChange = {(e) => setEditText(e.target.value)}
                />
              ) : (
                <span
                  className = {task.completed ? "completed" : ""}
                >
                  {task.text}
                </span>
              )}

              {editingIndex === index ? (
                <button onClick={() => saveEdit(index)}>
                  Save
                </button>
              ) : (
                <button onClick={() => startEdit(index)}>
                  Edit
                </button>
              )}

              <span
                style = {{
                  textDecoration:
                    task.completed ? "line-through" : "none"
                }}
              > 
              </span>
            
              <button 
                className="delete-btn"
                onClick={() => deleteTask(index)}>Delete</button>

            </li>
          ))
        )}
      </ul>

    </div>
  )
}

export default App
