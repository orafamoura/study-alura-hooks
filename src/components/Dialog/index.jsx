import { useRef } from 'react';
import './dialog.style.css'

export function Dialog () {
    //programacao imperativa
    //const dialog = document.querySelector("dialog"); nao deve ser utilizado para buscas no DOM

    const dialogRef = useRef(null)

    //programacao declarativa
    const openDialog = () => {
        dialogRef.current.showModal();
    };

    const closeDialog = () => {
        dialogRef.current.close();
    };

    return (
        <>
        <dialog ref={dialogRef}>
            <p>modal aberta</p>
            <button autoFocus onClick={closeDialog}>Close</button>
        </dialog>
        <button onClick={openDialog}>Show the dialog</button>
        </>

    )
}