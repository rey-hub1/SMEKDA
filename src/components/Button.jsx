export function PrimButton({ children, onClick }) {
    return (
        <button
            onClick={onClick}
            className="bg-prim text-back py-2 px-5 rounded-md hover:bg-prim hover:text-tex font-medium transition"
        >
            {children}
        </button>
    )
}
export function SecButton({ children, onClick }) {
    return (
        <button
            onClick={onClick}
            className="bg-sec text-tex py-2 px-5 rounded-md hover:bg-prim  hover:text-tex font-medium transition"
        >
            {children}
        </button>
    )
}
export function OutButton({ children, onClick }) {
    return (
        <button
            onClick={onClick}
            className="border-back border text-back py-2 px-5 rounded-md hover:bg-sec  hover:text- font-medium transition"
        >
            {children}
        </button>
    )
}