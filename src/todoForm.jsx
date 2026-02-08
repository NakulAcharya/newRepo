import { useState } from "react"

 export const TodoForm=({onAdd})=>{
let [inputvalue, setinputvalue] =useState({})

const handleinputchange =(value)=>{
 setinputvalue({id:value, content:value, ischecked:false})
}
const handleSubmit =(event)=>{
event.preventDefault();
onAdd(inputvalue)
setinputvalue({id:"", content:"", ischecked:false})
}
 return (
     <section className="form">
        <form onSubmit={handleSubmit}>
          <div>
        <input type="text" className="todo-input" autoComplete="off"
        value={inputvalue.content}
        onChange={(event)=>{handleinputchange(event.target.value)}}
        />
          </div>
          <div>
            <button type="submit" className="todo-button"> Add task</button>
          </div>
        </form>
      </section>
 )
 }
 
 
 
 
