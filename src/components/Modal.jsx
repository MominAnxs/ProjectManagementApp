import { useRef, forwardRef, useImperativeHandle } from "react";
import { createPortal } from "react-dom";

const Modal = forwardRef(function Modal({children, buttonCaption}, ref) {

    const dialog = useRef();
    useImperativeHandle(ref, () => {

        return {
            open() {
               dialog.current.showModal(); 
            }
        };
    });

    return createPortal(
    <dialog className="backdrop:bg-stone-900/90 px-10 py-5 rounded-xl" ref={dialog}>{children}
    <form className="mt-5 flex justify-center" method="dialog">
        <button className="px-4 py-2 border-2 rounded-md border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white hover:border-transparent transition-colors duration-100">{buttonCaption}</button>
    </form>
    </dialog>, document.getElementById('modal-root'));
});

export default Modal;