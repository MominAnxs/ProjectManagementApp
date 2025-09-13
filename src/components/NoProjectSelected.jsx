import noProjectSelected from '../assets/images/no-project-selected.png';
import CreateButton from './CreateButton.jsx';

export default function NoProjectSelected({onStartAddProject}) {

    return <div className="mt-24 text-center mx-auto">
        <img src={noProjectSelected} className="mx-auto object-contain"/>
        <h2 className="tet-xl fron-bold text-stone-500 my-4">No Project Selected</h2>
        <p className="text-stone-400 mb-4">Please select a project from the sidebar or create a new one.</p>
        <p className="mt-8">
            <CreateButton onClick={onStartAddProject}>Create new Project</CreateButton>
        </p>
    </div>
}