// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";

const hoverLift = {
    whileHover : { y: -2 }, transition : { duration: 0.15 }
}
export function PrimButton({ children, onClick, classname = "" }) {
    return (
        <motion.button
            onClick={onClick}
            {...hoverLift}
            // animation={hoverLift}
            className={`${classname} bg-prim text-back py-2 px-5 rounded-md hover:bg-prim hover:text-back font-medium transition duration-100 shadow-md hover:shadow-lg`}
        >
            {children}
        </motion.button>
    )
}
export function SecButton({ children, onClick, classname = "" }) {
    return (
        <motion.button
            {...hoverLift}
            onClick={onClick}
            className={`${classname}bg-sec text-tex py-2 px-5 rounded-md hover:bg-prim  hover:text-tex font-medium transition duration-100 shadow-md hover:shadow-lg`}
        >
            {children}
        </motion.button>
    )
}
export function OutButton({ children, onClick, classname = "" }) {
    return (
        <motion.button
            {...hoverLift}
            onClick={onClick}
            className={`${classname} border-back border text-back py-2 px-5 rounded-md hover:bg-back  hover:text-tex font-medium transition duration-300 delay-75 shadow-md hover:shadow-lg`}
        >
            {children}
        </motion.button>
    )
}