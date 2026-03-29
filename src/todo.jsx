/* export default function ToDo({task, isDone}) {
    return (
        <>
            <li>Task: {task} </li>
        </>
    )
} */
import "./todo.css"

/* export default function ToDo({task, isDone}){
    if(isDone === true){
        return(
            <>
            <li>Done : {task} </li>
            </>
        )
    }
    else{
        return(
            <>
            <li>Pending : {task} </li>
            </>
        )
    }
} */
export default function ToDo({ task, isDone, time = 0 }) {
    return isDone ?
        <li>Done- {task} duration- {time} minutes </li>
        : <li>Pending- {task} </li>
}

