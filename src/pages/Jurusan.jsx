// src/pages/NotFound.js
import React from 'react';
import Navbar from '../navbar/Navbar';
import { Card, CardContent } from "@/components/ui/card"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

const imageListCorou = [
    "/jurusan/corousel/1.png",
    "/jurusan/corousel/2.png",
    "/jurusan/corousel/3.png",
    "/jurusan/corousel/4.png",
    "/jurusan/corousel/5.png",
    "/jurusan/corousel/6.png",
    "/jurusan/corousel/7.png",
]
const imageListCard = {
    akl: "/jurusan/akl.png",
    dpb: "/jurusan/dpb.png",
    mp: "/jurusan/mp.png",
    pms:"/jurusan/pms.png",
    rpl: "/jurusan/rpl.png",
    tjkt: "/jurusan/tjkt.png",
    
}
export default function Jurusan() {
    return (
        <>
            <Navbar version="transparen" />
            <img src="/JurusanTop.png" alt="" />
            <section className=" px-[6vw] mt-[4vh]">
                <h3 className='text-3xl font-bold'>Jurusan</h3>
                <div className="grid grid-cols-2 gap-1 mt-[2vh]">
                    <Kotak tittle="rpl" color="#4C96CE" >Rekayasa Perangkat Lunak (RPL) adalah bidang ilmu yang mempelajari cara mengembangkan perangkat lunak, termasuk perancangan, pembuatan, pemeliharaan, dan manajemen kualitasnya</Kotak>
                    <Kotak tittle="tjkt" color="#83549A" >Teknik Komputer dan Jaringan, sebuah jurusan di SMK yang mempelajari tentang komputer, jaringan, hardware, software, dan berbagai aspek IT terkait.</Kotak>
                    <Kotak tittle="pms" color="#26A55B" >Jurusan Pemasaran membekali siswa dengan keterampilan di bidang penjualan, promosi, pelayanan konsumen, hingga digital marketing. Lulusan siap terjun ke dunia usaha maupun industri, serta memiliki bekal untuk menjadi wirausaha mandiri yang kompeten.</Kotak>
                    <Kotak tittle="mp" color="#C0A432" >Jurusan ini membekali siswa dengan keterampilan administrasi perkantoran, pengelolaan dokumen, layanan publik, serta penggunaan teknologi perkantoran modern. Lulusan dipersiapkan untuk menjadi tenaga administrasi yang terampil, cekatan, dan siap bersaing di dunia kerja.</Kotak>
                    <Kotak tittle="akl" color="#ED55AB" >Jurusan AKL mengajarkan siswa tentang pencatatan transaksi keuangan, penyusunan laporan keuangan, perpajakan, dan pengelolaan keuangan lembaga. Lulusan siap bekerja di bidang akuntansi, administrasi keuangan, maupun melanjutkan ke jenjang pendidikan yang lebih tinggi.</Kotak>
                    <Kotak tittle="dpb" color="#D23636" >Jurusan ini fokus pada penguasaan teknik desain, pembuatan pola, dan produksi busana dengan sentuhan kreativitas dan tren fashion terkini. Siswa dilatih menjadi desainer, penjahit profesional, atau wirausahawan di bidang industri fashion yang kompetitif.</Kotak>
                </div>

            </section>
            <section className=' px-[6vw] mt-[10vh]'>
                <h4 className='text-3xl font-bold' >Projek Siswa</h4>
                <div className='flex justify-center mt-[4vh]'>

                    <Carousel className="w-full max-w-[80vw]">
                        <CarouselContent className="-ml-1">
                            {imageListCorou.map((image, index) => (
                                <CarouselItem key={index} className="pl-1 md:basis-1/2 lg:basis-1/3">
                                    <div className="px-4">
                                        <Card className="py-0 h-[30vh]">
                                            <CardContent className="flex p-0  ">
                                                <div className=' w-full h-full'>
                                                    <img
                                                        src={image}
                                                        alt={`image ${index + 1}`}
                                                        className='object-cover '
                                                    />
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                    </Carousel>
                </div>

            </section>
            <footer className='py-[3vh] bg-BD-600 flex justify-around mt-[10vh]'> 
                    <div className="flex gap-[1vw] font">
                        <p>Beranda</p>
                        <p>Jurusan</p>
                        <p>Dokumentasi</p>
                        <p>Tentang Kita</p>
                    </div>
                <p>© 2025 SMKN 2 Purwakarta. All rights reserved.</p>
            </footer>
        </>
    );
}

function Kotak({ tittle, color, children }) {
    const img = imageListCard[tittle];
    return (
        <div className='flex w-fit'>
            {/* GARIS */}
            <div className={`w-[2%] h-[100%] z-30`} style={{ backgroundColor: color }}></div>

            <div className='w-[35vw] bg-BD-200 flex relative z-0'>
                {
                    /* Background dengan opacity 10% */
                }
                <div className='absolute inset-0' style={{
                    backgroundImage: `url("${img}")`,
                    backgroundSize: 'cover',
                    // Agar gambar menutupi area dengan benar
                    backgroundPosition: 'center',
                    opacity: 0.1 // Gambar menjadi 10% transparan

                }} />
                {
                    /* Konten Teks */
                }
                <div className='p-2 relative'>
                    <h6 className='text-xl font-semibold uppercase'>{tittle}</h6>
                    <p>{children}</p>
                </div>
            </div>
        </div>);
}
