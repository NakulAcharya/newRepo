import { MdCheck, MdDeleteForever } from "react-icons/md"

export const TodoList =({data,handledeletetask,checked,handlecheck})=>{
    return(
        <li  className="todo-item"><span className={checked?"checkList":"notCheckList"}>{data}</span>
                  <button className="check-btn" onClick={()=>handlecheck(data)} ><MdCheck /> </button>
                  <button className="delete-btn" onClick={()=>handledeletetask(data)}><MdDeleteForever /> </button></li>
    )
}