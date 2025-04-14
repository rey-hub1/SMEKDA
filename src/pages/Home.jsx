import { FaCamera, FaInstagram, FaPhoneAlt, FaTiktok } from "react-icons/fa";
import { HiSpeakerphone } from "react-icons/hi";
import { IoSchool } from "react-icons/io5";
import { PrimButton, SecButton } from "../components/Button";
import { MdMail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import Navbar from "../navbar/Navbar";
import TAK from "@/utils/TextAnimatedKata";
import TAH from "@/utils/TextAnimatedHuruf";


export default function Home() {
    return (
        <>
            <Navbar version="transparent" />

            <section className="relative px-[6vw] bg-BD-500 max-w-[100vw] 
            bg-[url('/home/HomeHero1.png')] bg-cover bg-center h-[85vh]"
            >
                <div className="flex justify-center gap-10 items-end h-full text-BD-50 ">
                    <img className="w-[24%]" src="/home/HomeHeroAfgan.png" alt="" />
                    <div className="items-center -ml-0  pb-[30vh]">
                        <h2 className="text-2xl font-semibold" >WELCOME TO </h2>
                        <h2 className="text-4xl text-BD-300 font-bold">SMKN 2 PURWAKARTA </h2>
                        <p className="w-[35vw] mb-2">Let us think of education as the means of developing our greatest abilities, because in each of us there is a private hope and dream which, fulfilled, can be translated into benefit for everyone and greater strength for our nation. John F. Kennedy</p>
                        <SecButton onClick={() => { }}>Learn More</SecButton>
                    </div>
                </div>
                {/* KOTAK */}
                <div className="absolute items-center -bottom-25 flex w-[80vw] left-1/2 -translate-x-1/2  text-center ">
                    <div className="flex flex-col rounded-xl shadow-lg justify-center items-center bg-BD-100 p-7 z-10 
                    w-[32%]">
                        <FaCamera className="text-5xl" />
                        <h6 className="text-[1.2em] font-bold">Aktivitas & Kehidupan Sekolah</h6>
                        <p className="text-[0.8em] mb-2">Lihat serunya kegiatan belajar, praktik industri, dan berbagai event menarik yang bikin sekolah ini lebih dari sekadar tempat belajar.</p>
                        <PrimButton onClick={() => { }}>Learn More</PrimButton>
                    </div>
                    <div className="flex flex-col rounded-xl shadow-xl justify-center items-center bg-BD-100 p-7 w-[36%] z-20
                    ">
                        <IoSchool className="text-[3.7rem]" />
                        <h6 className="text-[1.2em] font-bold">Kenapa Memilih SMKN 2 Purwakarta?</h6>
                        <p className="text-[0.8em] mb-2">Temukan alasan kenapa Smekda jadi pilihan terbaik untuk masa depanmu. Dari jurusan unggulan sampai lingkungan belajar yang positif.</p>
                        <PrimButton className="mt-[1vh]" onClick={() => { }}>Learn More</PrimButton>
                    </div>
                    <div className="flex flex-col rounded-xl shadow-lg justify-center items-center bg-BD-100 p-7 z-10
                 w-[32%]">
                        <HiSpeakerphone className="text-5xl" />
                        <h6 className="text-[1.2em] font-bold">Info Terbaru & Pengumuman</h6>
                        <p className="text-[0.8em] mb-2">Dapatkan update terkini seputar pengumuman, jadwal penting, dan kegiatan sekolah langsung dari sumber resminya.</p>
                        <PrimButton className="mt-[1vh]" onClick={() => { }}>Learn More</PrimButton>
                    </div>
                </div>
            </section>
            <section className="h-screen pt-[30vh] px-[6vw]">
                <div className="flex justify-between items-center">
                    <div className="w-[40%]">
                        <h4 className="text-4xl font-bold">
                            <TAH  >Kenapa Harus </TAH>
                            <div className="flex mt-1">

                                <TAH  >Memilih</TAH>
                                <TAH className=" text-BD-600" >SMK?</TAH>
                            </div>
                        </h4>
                        <p className="mt-[1vh] mb-2">
                            <TAK >SMK bukan sekadar sekolah — ini langkah awal menuju dunia kerja dan dunia nyata. Di SMK, kamu gak cuma belajar teori, tapi juga praktik langsung sesuai jurusan. Dengan program keahlian yang disesuaikan kebutuhan industri, kamu bisa siap kerja, kuliah, atau bahkan wirausaha setelah lulus.</TAK>
                        </p>
                        <PrimButton onClick={() => { }}>Learn More</PrimButton>
                    </div>
                    <div className="flex h-[50vh] ">
                        <div className="h-[100%] bg-BD-300">
                            <img src="/home/HomeHeroAfgan.png" className="h-full object-cover" alt="" />
                        </div>
                        <div>
                            <div className="h-[50%] bg-BD-300">
                                <img src="/home/HomeHeroAfgan.png" className="h-full object-cover" alt="" />

                            </div>
                            <div className="h-[50%] bg-BD-300">
                                <img src="/home/HomeHeroAfgan.png" className="h-full object-cover" alt="" />
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            <section className="h-[70vh] px-[6vw]  text-BD-50 text-center mt-[0vh] ">
                {/* KOTAKS */}
                <div className="flex w-full justify-center align-middle items-center gap-[4vw] h-[20vh] ">
                    {/* Kotak */}
                    <div className="flex-1 flex-col p-6 h-full items-center bg-BD-500 rounded-xl shadow-xl flex justify-center">
                        <FaPhoneAlt className="text-[2em] text-BD-50" />
                        <h6 className="text-[1.3em] font-semibold">(+62) 0264200724</h6>
                        <p className="text-[0.8em]">Hubungi kami untuk informasi lebih lanjut seputar kegiatan dan pendaftaran.</p>
                    </div>
                    <div className="flex-1 flex-col p-6 h-full items-center bg-BD-500 rounded-xl shadow-xl flex justify-center">
                        <MdMail className="text-[2em] text-BD-50" />
                        <h6 className="text-[1.3em] font-semibold">smknegeri2pwk@gmail.com</h6>
                        <p className="text-[0.8em]">Kirim pertanyaan, saran, atau kerja sama langsung ke inbox resmi kami.</p>
                    </div>
                    <div className="flex-1 flex-col p-6 h-full items-center bg-BD-500 rounded-xl shadow-xl flex justify-center">
                        <FaLocationDot className="text-[2em] text-BD-50" />
                        <h6 className="text-[1.3em] font-semibold">Purwakarta, Purwakarta</h6>
                        <p className="font-semibold text-[0.8em]">JL. JENDERAL A. YANI NO.98 PURWAKARTA</p>
                    </div>
                </div>
                {/* <img src="/home/peta.png" className="w-full" alt="" /> */}
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.7967500369728!2d107.43975387430339!3d-6.547328664003848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e690e5975014a5d%3A0x87f7a97e7f9f961!2sSMKN%202%20Purwakarta!5e0!3m2!1sid!2sid!4v1744383656417!5m2!1sid!2sid"
                    // width={600}
                    // height={450}
                    className="w-full h-full py-[5vh]"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />

            </section>
            <footer className="bg-BD-600 px-[6vw] h-[70vh] text-BD-50 flex flex-col gap-[2vh]">
                <div className="flex pt-[25vh] items-center gap-[1vw] ">
                    <img src="/home/smekda.png" alt="" />
                    <h4 className="text-3xl font-bold">SMKN2PWK</h4>
                    <div className="w-px h-16 ml-5 bg-gray-300"></div>

                    <p className="text-[1em] font-semibold leading-5">Smekda Hebat, Smekda bisa,<br />Smekda Ceria</p>
                </div>
                <div className="flex gap-[2vw]">
                    <div className="flex items-center gap-[1vw]">
                        <FaLocationDot className="text-[2em] text-BD-50" />
                        <h5 className="text-[1.2em] font-semibold">Purwakarta, Purwakarta</h5>
                    </div>
                    <div className="flex items-center gap-[1vw]">
                        <MdMail className="text-[2em] text-BD-50" />
                        <h5 className="text-[1.2em] font-semibold">Purwakarta, Purwakarta</h5>
                    </div>
                    <div className="flex items-center gap-[1vw]">

                        <FaPhoneAlt className="text-[2em] text-BD-50" />
                        <h5 className="text-[1.2em] font-semibold">Purwakarta, Purwakarta</h5>
                    </div>
                    <div className="w-px h-10 bg-gray-300 "></div>
                    <div className="flex flex-1 items-center gap-[1vw] justify-end">
                        <FaInstagram className="text-3xl" />
                        <FaTiktok className="text-3xl" />
                    </div>
                </div>
                <hr className="border-t border-gray-300 my-4 mt-[10vh]" />
                <p>© 2025 SMKN 2 Purwakarta. All rights reserved.</p>
            </footer>
        </>
    );
}