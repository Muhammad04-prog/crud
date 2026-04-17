
export default function Modal(props) {
  const { open, children, title, handleClose, handleClick } = props;
  return (
    <dialog
      open={open}
      className="w-75 mt-100 m-auto shadow-xl border p-3 rounded-xl"
    >
      <h1>{title}</h1>
      {children}

      <footer>
        <button onClick={handleClose}>close</button>
        <button onClick={handleClick}>save</button>
      </footer>
    </dialog>
  );
}
