import { FaInstagram, FaPhoneAlt, FaTiktok } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdMail } from "react-icons/md";

export default function Footer() {
    return ( <footer className="bg-prim px-[6vw]   py-3 md:py-0 text-back flex flex-col gap-[2vh]">
                    <div className="hidden md:flex pt-[25vh] items-center gap-[1vw] ">
                        <img src="/home/smekda.png" alt="" />
                        <h4 className="text-3xl font-bold">SMKN2PWK</h4>
                        <div className="w-px h-16 ml-5 bg-gray-300"></div>
    
                        <p className="text-[1em] font-semibold leading-5">Smekda Hebat, Smekda bisa,<br />Smekda Ceria</p>
                    </div>
                    <div className="hidden md:flex gap-[2vw]">
                        <div className="flex items-center gap-[1vw]">
                            <FaLocationDot className="text-[2em] text-back" />
                            <h5 className="text-[1.2em] font-semibold">Purwakarta, Purwakarta</h5>
                        </div>
                        <div className="flex items-center gap-[1vw]">
                            <MdMail className="text-[2em] text-back" />
                            <h5 className="text-[1.2em] font-semibold">Purwakarta, Purwakarta</h5>
                        </div>
                        <div className="flex items-center gap-[1vw]">
    
                            <FaPhoneAlt className="text-[2em] text-back" />
                            <h5 className="text-[1.2em] font-semibold">Purwakarta, Purwakarta</h5>
                        </div>
                        <div className="w-px h-10 bg-gray-300 "></div>
                        <div className="flex flex-1 items-center gap-[1vw] justify-end">
                            <FaInstagram className="text-3xl" />
                            <FaTiktok className="text-3xl" />
                        </div>
                    </div>
                    <hr className="hidden md:block border-t border-gray-300 my-4 mt-[10vh]" />
                    <p className="text-xs md:text-base text-center md:text-left lg:pb-[5vh]">© 2025 SMKN 2 Purwakarta. All rights reserved.</p>
                </footer> );
}