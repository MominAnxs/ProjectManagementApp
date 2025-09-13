import CreateButton from './CreateButton.jsx';

export default function ProjectsSidebar({onStartAddProject, projects, onSelectProject, selectedProjectId}) {
    
    return <aside className=" px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
        <h2 className="mb-8 font-bold uppercase text-stone-200 md:text-xl">Your Projects</h2>
        <div>
            <CreateButton onClick={onStartAddProject}>+ Add Projects</CreateButton>
        </div>
        <ul className="mt-8 flex flex-col gap-2">
        {projects.map((project) => {
                let cssClasses = "w-full text-left px-4 py-2 rounded-md hover:bg-stone-600 hover:text-stone-100 transition-colors duration-100"
                if(project.id === selectedProjectId){
                    cssClasses += " text-stone-400 bg-stone-700"
                }
                return(
                    <li key={project.id}>
                        <button 
                        onClick={()=> onSelectProject(project.id)} 
                        className={cssClasses}>
                        {project.title}</button>
                    </li>
                );
            } 
        )}
        </ul>
    </aside>
}