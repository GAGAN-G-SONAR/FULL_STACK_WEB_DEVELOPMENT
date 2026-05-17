import React,{useState} from 'react'

function App(){
    const [todo,setTodo]=useState([
    ])
    const [task ,setTask]=useState("")
    function createTodo(){
        setTodo(oldvalue=>{return [...oldvalue,task]})

    }

    return <div>
        <h1>THIS IS AN TO-DO APPLICATION</h1>
        <input type="text" value={task} onChange={event => {
            setTask(event.target.value)}}
            />
        <button onClick={createTodo}>Create A Task</button>
        <ul>
            {todo.map(td=>{
                return <li>{td}</li>
            })}
        </ul>
    </div>
}   
export default App