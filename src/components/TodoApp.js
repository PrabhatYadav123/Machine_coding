import { useEffect, useState } from "react"

export const TodoApp=()=>{

    const [values,setValues]=useState("");
    const [data,setData]=useState(()=>{
       return JSON.parse(localStorage.getItem("data")) || [];
    })
    const [editTodo,setEditTodo]=useState(null);

    useEffect(()=>{
        localStorage.setItem("data",JSON.stringify(data))
    },[data])

    const handleClick=()=>{
        if(!values) return;
        if(editTodo){
            const updatedTodo=data.map(item=>{
                if(editTodo===item.id){
                  return {...item,values}
                }
                return item;
            })
            setData(updatedTodo);
            setEditTodo(null);   

        }
        else {
            setData([...data,{id:Date.now(),values}]);
        }
        
        setValues('');
    }
    const deleteTodo=(id)=>{
        const filteredTodo=data.filter(item=>item.id!==id);
        setData(filteredTodo);
    }
    const editHandle=(todo)=>{
       setEditTodo(todo.id);
       setValues(todo.values);
    }
    return (
        <div>
            <input type='text' placeholder="enter the Details" value={values} onChange={(e)=>setValues(e.target.value)}/>
            <button onClick={handleClick}>Add</button>
            <div className="parent">
            {
                data.map((item)=>
                <div className="row" key={item.id}>
                    <button onClick={()=>editHandle(item)}>Edit</button>
                    {item.values}
                    <button onClick={()=>deleteTodo(item.id)}>Delete</button>
                    </div>)
            }
            </div>
        </div>
    )
}

