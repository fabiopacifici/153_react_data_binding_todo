import { use, useState } from "react"
const initialTasks = []

function App() {
  const [newTask, setNewTask] = useState('')
  const [tasks, setTasks] = useState(initialTasks)
  const [error, setError] = useState(false)

  function handleSubmit(e) {
    // Stop the page refresh
    e.preventDefault()
    //console.log(e);
    // read the value of the newTask input
    console.log(newTask);
    if (newTask.length >= 5) {
      // reset any error on screen
      setError(false)

      // ❌ insert a new task into the array
      //tasks.unshift(newTask)
      // Update the tasks list
      setTasks([newTask, ...tasks])
      // check if the tasks variable was updated
      console.log(tasks);
      setNewTask('')
    } else {

      //alert('Type at least 5 characters')
      setError(true)


    }


  }

  function removeTask(i) {
    console.log(i);
    const filteredTasks = tasks.filter((task, currentIndex) => currentIndex != i)
    console.log(filteredTasks);
    setTasks(filteredTasks)


  }

  return (
    <>
      <div className="container">
        <h1>Todos</h1>
        <div className="card p-3">

          {/* Add task Form */}
          <form onSubmit={handleSubmit}>
            <div className="d-flex gap-1">
              <input className="form-control" type="text" value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Add your task here" />
              <button className="btn btn-dark" type="submit">Send</button>
            </div>
            {error && <small className="text-danger">Type at least 5characters</small>}
          </form>

          {/* Todos */}

          {

            tasks.length === 0 ? <p>Nothing to do 🥳</p> :

              <ul className="list-group mt-3">

                {/* 0-learn-php */}
                {tasks.map((task, index) => (
                  <li className="list-group-item d-flex justify-content-between align-items-center" key={index + '-' + task.replaceAll(' ', '-').toLowerCase()}>
                    {task}
                    <button className="btn btn-danger btn-sm" onClick={() => removeTask(index)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </li>
                ))}
              </ul>

          }
        </div>
      </div>
    </>
  )
}

export default App
