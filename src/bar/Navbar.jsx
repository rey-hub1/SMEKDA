import {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion as motion } from "framer-motion";

const navigation = [
    { name: "Home", path: "/" },
    { name: "Jurusan", path: "/Jurusan" },
    { name: "Dokumentasi", path: "/about" },
    { name: "Tentang Kami", path: "/contact" },
];


function classNames(...classes) {
    return classes.filter(Boolean).join(" ");
}
const menuVariants = {
    hidden: { opacity: 1, y: -140 },
    visible: { opacity: 1, y: 0, transition: { duration: .6, ease: "easeOut", } },
    exit: { opacity: 1, y: -140, transition: { duration: .6, ease: "easeIn" } },
};



export default function Navbar({ version, className }) {
    const location = useLocation();

    // Tentukan kelas navbar berdasarkan versi
    const navbarClass = version === 'transparent'
        ? 'absolute bg-transparent ' // Versi 1
        : 'bg-white text-black'; // Versi 2
    const textClass = version === 'transparent'
        ? ' text-back hover:text-back-hover' // Versi 1
        : ' text-tex hover:text-tex-hover'; // Versi 2
    const afterClass = version === 'transparent'
        ? ' after:bg-back hover:after:bg-prim hover:after:opacity-30' // Versi 1
        : 'after:bg-tex hover:after:bg-tex-hover'; // Versi 2

    return (
        <Disclosure as="nav" className={`text-sm w-[100vw] font-medium ${navbarClass} z-40 ${className}`}>
            <div className="mx-auto px-0 md:px-[8vw] lg:px-[8vw]">
                <div className="relative flex h-16 items-center justify-between ">
                    {/* Mobile Menu Button */}
                    <div className="absolute inset-y-0 left-0 flex items-center md:hidden">
                        <DisclosureButton className="group relative inline-flex items-center justify-center ml-[4vw] rounded-md p-2  focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                            <Bars3Icon
                                aria-hidden="true"
                                className="block size-6 group-data-[open]:hidden"
                            />
                            <XMarkIcon
                                aria-hidden="true"
                                className="hidden size-6 group-data-[open]:block"
                            />
                        </DisclosureButton>
                    </div>

                    {/* Main Content: Logo and Navigation */}
                    <div className="flex flex-1 items-center justify-between">
                        {/* Logo */}
                        <div className="hidden md:flex shrink-0 items-center text-2xl border-gray-300">
                            <img src="/smekda.png" className="w-12" alt="" />
                        </div>

                        {/* Normal Navigation */}
                        <div className="hidden md:block">
                            <div className="flex space-x-4">
                                {navigation.map((item) => (
                                    <Link
                                        key={item.name}
                                        to={item.path}
                                        className={classNames(
                                            textClass,
                                            `${afterClass}  after:content-[''] a hover:bg-opacity-80 rounded-md px-3 py-2 relative hover:after:absolute hover:after:left-0 hover:after:bottom-0 hover:after:w-full hover:after:h-[2px]  hover:after:z-0 hover:after:rounded-full`,
                                            location.pathname === item.path
                                                ? "after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:rounded-full after:z-10"
                                                : ""
                                        )}
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <DisclosurePanel static>
                {({ open }) => (
                    <AnimatePresence>
                        {open && (
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                variants={menuVariants}
                                className="absolute top-full left-0 bg-Az-900 md:hidden z-10 rounded-b-md"
                            >
                                <div className="space-y-1 w-[100vw] px-[4vw] pb-3 pt-2 z-10">
                                    {navigation.map((item) => (
                                        <Link
                                            key={item.name}
                                            to={item.path}
                                            className="block rounded-md px-3 py-2 "
                                        >
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                )}
            </DisclosurePanel>
        </Disclosure>
    );
}
