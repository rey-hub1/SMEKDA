import { FaCamera, FaChalkboardTeacher, FaInstagram, FaPhoneAlt, FaTiktok } from "react-icons/fa";
import { HiAcademicCap, HiSpeakerphone } from "react-icons/hi";
import { IoSchool } from "react-icons/io5";
import { PrimButton, SecButton, OutButton } from "../components/Button";
import { MdMail, MdOutlineMonitor } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import Navbar from "../bar/Navbar";
import TAK from "@/utils/TextAnimatedKata";
import TAH from "@/utils/TextAnimatedHuruf";
import { PiHandshake } from "react-icons/pi";


export default function Home() {
    return (
        <>
            <Navbar className="hidden lg:block" version="transparent" />
            <Navbar className="block lg:hidden" version="transparet" />

            <Section1 />
            <Section2 />
            <Section3 />
            <section className="px-display relative md:h-[50vh] ">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.7967500369728!2d107.43975387430339!3d-6.547328664003848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e690e5975014a5d%3A0x87f7a97e7f9f961!2sSMKN%202%20Purwakarta!5e0!3m2!1sid!2sid!4v1744383656417!5m2!1sid!2sid"
                    // width={600}
                    // height={450}
                    className="w-full h-[60vh] left-0 md:px-[6vw] -bottom-40 py-[5vh] md:absolute"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade" />
            </section>

        </>
    );

}


function Section1() {
    return (
        <section className="relative px-display bg-back w-[100vw] 
        bg-[url('/home/HomeHeroHP.png')] lg:bg-[url('/home/HomeHero1.png')] bg-cover bg-center md:max-lg:pt-[4vh] lg:h-[85vh] xl:h-[85vh]">
            <div className="flex lg:justify-center gap-10 items-end h-full lg:text-back ">
                <img className="hidden lg:block  h-[clamp(400px,69vh,500rem)]" src="/home/HomeHeroAfgan.png" alt="" />
                <div className="lg:items-center -ml-0 py-[4vh] lg:pb-[30vh] ">
                    <h2 className="hidden lg:block text-2xl font-semibold ">WELCOME TO </h2>
                    <h2 className="text-xl  
                    lg:text-4xl lg:text-sec font-bold"
                    >SMKN 2 PURWAKARTA </h2>
                    <p className="lg:w-[35vw] mb-2">Let us think of education as the means of developing our greatest abilities, because in each of us there is a private hope and dream which, fulfilled, can be translated into benefit for everyone and greater strength for our nation. John F. Kennedy</p>
                    <PrimButton classname="block lg:hidden" onClick={() => { }}>Learn More</PrimButton>
                    <OutButton classname="hidden lg:block" onClick={() => { }}>Learn More</OutButton>
                </div>
            </div>
            {
                /* KOTAK */
            }
            <div className="hidden lg:flex absolute items-center -bottom-25  w-[100vw] px-display left-1/2 -translate-x-1/2  text-center ">
                <div className="flex flex-col rounded-xl shadow-lg justify-center items-center bg-back p-5 z-10 
                w-[32%]">
                    <FaCamera className="text-5xl" />
                    <h6 className="text-[1.2em] font-bold">Aktivitas & Kehidupan Sekolah</h6>
                    <p className="text-[0.8em] mb-2">Lihat serunya kegiatan belajar, praktik industri, dan berbagai event menarik yang bikin sekolah ini lebih dari sekadar tempat belajar.</p>
                    <PrimButton onClick={() => { }}>Learn More</PrimButton>
                </div>
                <div className="flex flex-col rounded-xl shadow-xl justify-center items-center bg-back p-6 w-[36%] z-20
                ">
                    <IoSchool className="text-[3.7rem]" />
                    <h6 className="text-[1.2em] font-bold">Kenapa Memilih SMKN 2 Purwakarta?</h6>
                    <p className="text-[0.8em] mb-2">Temukan alasan kenapa Smekda jadi pilihan terbaik untuk masa depanmu. Dari jurusan unggulan sampai lingkungan belajar yang positif.</p>
                    <PrimButton className="mt-[1vh]" onClick={() => { }}>Learn More</PrimButton>
                </div>
                <div className="flex flex-col rounded-xl shadow-lg justify-center items-center bg-back p-5 z-10
             w-[32%]">
                    <HiSpeakerphone className="text-5xl" />
                    <h6 className="text-[1.2em] font-bold">Info Terbaru & Pengumuman</h6>
                    <p className="text-[0.8em] mb-2">Dapatkan update terkini seputar pengumuman, jadwal penting, dan kegiatan sekolah langsung dari sumber resminya.</p>
                    <PrimButton className="mt-[1vh]" onClick={() => { }}>Learn More</PrimButton>
                </div>
            </div>
        </section>);
}

function Section2() {
    return <section className="py-[10vh] md:pt-[15vh] px-display">
        <div className="flex flex-col md:flex-row justify-between md:items-center">
            <div className="md:w-[40%]">
                <h4 className="text-4xl font-bold hidden md:block">
                    <TAH>Kenapa Harus </TAH>
                    <div className="flex mt-1">
                        <TAH>Memilih</TAH>
                        <TAH className=" text-prim">SMK?</TAH>
                    </div>
                </h4>
                <h4 className="text-xl font-bold block md:hidden">
                    {/* <TAH>Kenapa Harus </TAH> */}
                    <div className="flex mt-1 text-xl">
                        <TAH>Kenapa Memilih</TAH>
                        <TAH className=" text-prim">SMEKDA?</TAH>
                    </div>
                </h4>
                <p className="mt-[1vh] mb-2 hidden md:block">
                    <TAK>SMK bukan sekadar sekolah — ini langkah awal menuju dunia kerja dan dunia nyata. Di SMK, kamu gak cuma belajar teori, tapi juga praktik langsung sesuai jurusan. Dengan program keahlian yang disesuaikan kebutuhan industri, kamu bisa siap kerja, kuliah, atau bahkan wirausaha setelah lulus.</TAK>
                </p>
                <PrimButton classname="hidden md:block" onClick={() => { }}>Learn More</PrimButton>
            </div>
            <div className=" h-[35vh] hidden md:flex ">
                <div className="h-[100%] bg-prim ">
                    <img src="/home/HomeHeroAfgan.png" className="h-full object-cover" alt="" />
                </div>
                <div>
                    <div className="h-[50%] bg-prim">
                        <img src="/home/HomeHeroAfgan.png" className="h-full object-cover" alt="" />

                    </div>
                    <div className="h-[50%] bg-prim">
                        <img src="/home/HomeHeroAfgan.png" className="h-full object-cover" alt="" />
                    </div>
                </div>
            </div>

            <div className="block md:hidden">
                <Card1
                    tittle="Jurusan Lengkap & Relevan"
                    content="Dari RPL, TJKT, sampai AKL—semua jurusan di Smekda disiapkan buat dunia kerja dan masa depan yang digital."
                >
                    <HiAcademicCap className="text-prim text-4xl" />
                </Card1>
                <Card1
                    tittle="Fasilitas Lengkap & Modern"
                    content="Kelas ber-AC, lab komputer kekinian, bengkel teknik, dan wifi sekolah yang bisa diandalkan—belajar jadi makin nyaman dan maksimal."
                >
                    <MdOutlineMonitor className="text-prim text-4xl" />
                </Card1>
                <Card1
                    tittle="Guru Profesional & Supportif"
                    content="Belajar bareng guru-guru berpengalaman yang gak cuma ngajarin teori, tapi juga praktik dan kasih dukungan ke siswa"
                >
                    <FaChalkboardTeacher className="text-prim text-4xl" />
                </Card1>
                <Card1
                    tittle="Link & Kerjasama Industri Luas"
                    content="Smekda punya banyak relasi dengan dunia industri dan perusahaan, jadi peluang magang dan kerja setelah lulus makin terbuka lebar"
                >
                    <PiHandshake className="text-prim text-4xl" />
                </Card1>
            </div>
        </div>
    </section>;
}
function Card1({ children, tittle, content }) {
    return <div className="flex items-center justify-between gap-2 pt-3">
        {children}
        <div className="flex flex-col flex-1">
            <h6 className="font-bold ">{tittle}</h6>
            <p className="text-sm leading-4">{content}</p>
        </div>
    </div>;
}

function Section3() {
    return (
        <section className=" px-display  text-back  mt-[0vh] ">
            {/* KOTAKS */}
            <div className="hidden md:flex w-full justify-center text-center align-middle items-center gap-[0.5vw] h-[clamp(200px,20vh,260px)] ">
                {/* Kotak */}
                <Card3
                    tittle="(+62) 0264200724"
                    content="Hubungi kami untuk informasi lebih lanjut seputar kegiatan dan pendaftaran." >
                    <FaPhoneAlt className="text-[2em] text-back" />
                </Card3>
                <Card3
                    tittle="smknegeri2pwk@gmail.com"
                    content="Kirim pertanyaan, saran, atau kerja sama langsung ke inbox resmi kami." >
                    <MdMail className="text-[2em] text-back" />
                </Card3>
                <Card3
                    tittle="Purwakarta, Purwakarta"
                    content="JL. JENDERAL A. YANI NO.98 PURWAKARTA" >
                    <FaLocationDot className="text-[2em] text-back" />
                </Card3>


            </div>
            {/* <div className="w-full h-16 bg-prim"></div> */}
            <div className="flex flex-col gap-2 md:hidden text-tex pt-2 ">
                <Card2 content="(+62) 0264200724">
                    <FaPhoneAlt className="text-[1.4em] text-back" />
                </Card2>
                <Card2 content="smknegeri2pwk@gmail.com">
                    <MdMail className="text-[1.4em] text-back" />
                </Card2>
                <Card2 content="JL. Jendral A. Yani No.98 Purwakarta">
                    <FaLocationDot className="text-[1.4em] text-back" />
                </Card2>

            </div>
            {/* <img src="/home/peta.png" className="w-full" alt="" /> */}


        </section>);
}

function Card3({ children, content, tittle }) {
    return <div className="w-1/3 flex-col p-6 h-full items-center bg-prim rounded-md shadow-xl flex justify-center">
        {children}
        <h6 className="text-[1.2em] font-semibold break-all">{tittle}</h6>
        <p className="text-[0.8em]">{content}</p>
    </div>;
}

function Card2({ children, content }) {
    return <div className="flex gap-1  items-center">
        <div className="h-24 px-1 bg-prim flex items-center rounded-tl-md rounded-bl-md">
            {children}
        </div>
        <h6 className="text-lg font-semibold text-prim leading-6">{content}</h6>
    </div>;
}
