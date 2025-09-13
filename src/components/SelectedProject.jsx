import Task from "./Task.jsx";

export default function SelectedProject({ project, onDelete, onAddTask, onDeleteTask, tasks }) {

    const fotmattedDate = new Date(project.dueDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    return <div className="w-[35rem] mt-16 mx-auto flex items-center flex-col">
        <header className="pb-4 mb-4 border-b-2 border-stone-300 w-full">
            <div className="flex items-center justify-between my-4">
                <h1 className="text-3xl font-inter font-bold text-stone-600 mb-2">{project.title}</h1>
                <button className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950" onClick={onDelete}>Delete</button>
            </div>
            <p className="mb-4 font-inter text-stone-400">{fotmattedDate}</p>
            <p className="text-stone-600 whitespace-pre-wrap font-nunito">{project.description}</p>
        </header>
        <Task onAddTask={onAddTask} onDeleteTask={onDeleteTask} tasks={tasks} />
    </div>
}