import { useState } from "react";

export default function TaskForm({onAddTask}) {
    const[input,setInput]=useState("")
    const handleSubmit=(e)=>{
        e.preventDefault();
        if (!input.trim()) return;
        
        onAddTask(input);
        setInput("")
    };

    return(
        <form onSubmit={handleSubmit} style={{display:"flex",gap:"10px"}}>
         <input 
           type="text"
           placeholder="Enter the task"
           value={input}
           onChange={(e) => setInput(e.target.value)}
           style={{ flex:1, padding:"8px" }}
        />
        <button type='submit'> Add </button>
        </form>
    );
}