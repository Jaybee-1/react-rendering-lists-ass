interface Todo{
    id:number,
    text: string,
    completed:boolean,
}

function ToDoList() {
    const todos: Todo[] =[
        {
            id: 1,
            text: "Complete React Fundamental Course on lms",
            completed: false,
        },
        {
            id: 2,
            text: "Finish up Rendering lists lab",
            completed: true,
        },
        {
            id: 3,
            text: "Prepare for the week ahead",
            completed: true,
        },
        {
            id: 4,
            text: "Finish React course",
            completed: false,
        },
    ]
  return (
    <div>
        <h2>My Tasks</h2>
        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>
                    <span>{todo.id}</span>
                    
                    <span>{todo.text}</span>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default ToDoList