import { useEffect, useState } from "react";
import "./todo.css";
import { MdDeleteForever,MdCheck  } from "react-icons/md";
import { TodoForm } from "./todoForm";
import { TodoList } from "./todoList";

export const Todo = () => {

  const Mytodo = "MyTodo" 

let [task,setTask]= useState(()=>{
  const rawtodo = localStorage.getItem(Mytodo)
  if(!rawtodo) return []
  return JSON.parse(rawtodo)
})
let [datetime,setdatetime]= useState("")


const handleSubmit =(inputvalue)=>{
  const {id,content,ischecked} = inputvalue
  //if input is empty or not
if (!content) return
const ifmatched =task.find((currentTask)=>currentTask.content === content)
if (ifmatched) return 
// if(task.includes(inputvalue)) return
setTask((previous)=>[...previous,{id,content,ischecked}])

}
//add tdods to local storage 
localStorage.setItem(Mytodo,JSON.stringify(task))



useEffect(() => {
  const interval = setInterval(() => {
    const obj = new Date();
    let today = obj.toLocaleDateString();
    let currentTime = obj.toLocaleTimeString();
    setdatetime(`${today} - ${currentTime}`);
  }, 1000);

  return () => clearInterval(interval);
}, []);

 const handleDelete =(taskvalue)=>{

  const updatedtask = task.filter((curtask)=>curtask.content !==taskvalue) 
  setTask(updatedtask)
 }

const handleClearAlll =()=>{
  setTask([])
}
const handlechecktask =(content)=>{ 
const updatedtask = task.map((currenttask)=>{
  if(currenttask.content===content)
return {...currenttask, ischecked:!currenttask.ischecked} 
  else{
    return currenttask
  }
})
 setTask(updatedtask)

}


  return (
   <section className="todo-container">
     <header>
      <h1>
        Todo List
      </h1>
      <h2 className="date-time">{datetime}</h2>
     <TodoForm onAdd={handleSubmit} />
      <section className="myUnOrdList"> 
            <ul className="">
              {
                task.map((currenttask)=>{
                  return <TodoList key={currenttask.id} data={currenttask.content} handledeletetask={handleDelete} handlecheck={handlechecktask} checked={currenttask.ischecked} />
                })
              }
            </ul>
      </section>
      <section>
        <button className="clear-btn" onClick={handleClearAlll}> Clear All</button>
      </section>
     </header>

   </section>
  );
};
