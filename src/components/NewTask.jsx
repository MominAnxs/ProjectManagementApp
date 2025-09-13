import { useState } from "react";

export default function NewTask({onAddTask}) {

    const [enteredTask, setEnteredTask] = useState('');

    function handleChange(event) {
        setEnteredTask(event.target.value);
    }

    function handleClick() {

        if(enteredTask.trim().length === 0){
            return;
        }
        onAddTask(enteredTask);
        setEnteredTask('');
    }

    return <div className="flex gap-4 items-center justify-between">
        <input type="text" className="px-2 py-1 rounded-sm bg-stone-200" onChange={handleChange} value={enteredTask} />
        <button className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950" onClick={handleClick}>+ Add Tasks</button>
    </div>
}