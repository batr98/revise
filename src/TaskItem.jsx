function TaskItem({task,onToggleTask,onDeleteTask}){
    return(
       <div
         style={{
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center",
            padding:"10px",
            border:"1px solid #ccc",
            marginBottom:"10px",
            borderRadius:"8px",
         }}
       >
        <span 
          onClick={()=>onToggleTask(task.id)}
          style={{
             cursor:"pointer",
             textDecoration:task.completed?"line-through":"none",
          }}
        >
         {task.text}
        </span>

        <button onClick={() => onDeleteTask(task.id)}>Delete</button>
       </div>
    )
}
export default TaskItem