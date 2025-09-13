export default function CreateButton({children, ...props}){

    return <button className="font-nunito text-xs px-4 py-2 bg-stone-700 text-stone-400 rounded-md md:text-base hover:bg-stone-600 hover:text-stone-100 transition-colors duration-100" {...props}>{children}</button>
}