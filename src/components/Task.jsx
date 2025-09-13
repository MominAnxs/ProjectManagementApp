import NewTask from "./NewTask.jsx";

export default function Task({tasks, onAddTask, onDeleteTask}){

    return <section className="w-full mt-4">
        <h2 className="text-2xl font-bold font-inter text-stone-700 mb-4">Tasks</h2>
        <NewTask onAddTask={onAddTask}/>
        {tasks.length === 0 &&
        <p className="text-stone-800 my-4">This project does not have any Tasks yet.</p>
        }
        {tasks.length > 0 && <ul className="p-4 mt-8 rounded-md bg-stone-100">
            {tasks.map((task)=> <li key={task.id} className="flex justify-between my-4">
                <span>{task.text}</span>
                <button className="font-nunito text-xs px-4 py-2 bg-stone-700 text-stone-400 rounded-md md:text-base hover:bg-stone-600 hover:text-stone-100 transition-colors duration-100" onClick={()=> onDeleteTask(task.id)}>Clear Task</button>
                </li>)}
            </ul>}
    </section>
}