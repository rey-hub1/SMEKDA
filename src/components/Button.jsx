export function PrimButton({children, onClick}) {
    return(
        <button
            onClick={onClick}
            className="bg-BD-800 text-BD-50 py-2 px-5 rounded-xl hover:bg-BD-300 hover:text-BD-950 font-semibold transition"
        >
            {children}
        </button>
    )
}
export function SecButton({children, onClick}) {
    return(
        <button
            onClick={onClick}
            className="border-BD-100 border text-BD-50 py-2 px-5 rounded-xl hover:bg-BD-300  hover:text-BD-950 font-semibold transition"
        >
            {children}
        </button>
    )
}