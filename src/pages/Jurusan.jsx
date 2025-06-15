// src/pages/NotFound.js
import React from 'react';
import Navbar from '../bar/Navbar';
import { Card, CardContent } from "@/components/ui/card"
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { Link } from 'react-router-dom';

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
    pms: "/jurusan/pms.png",
    rpl: "/jurusan/rpl.png",
    tjkt: "/jurusan/tjkt.png",
}
const LinkCardList = Object.fromEntries(
    Object.entries(imageListCard).map(([key, value]) => [
        key,
        value.slice(0, -4) // Menghapus 4 karakter terakhir (.png)
    ])
);

export default function Jurusan() {
    return (
        <>
            <Navbar version="transparen" />
            <img src="/JurusanTop.png" alt="" />
            <section className=" px-display mt-[4vh]">
                <h3 className='text-3xl font-bold'>Jurusan</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8  mt-[2vh]">
                    <Kotak to={LinkCardList[1]} tittle="rpl" color="#4C96CE" >Rekayasa Perangkat Lunak</Kotak>
                    <Kotak tittle="tjkt" color="#83549A" >Teknik Komputer dan Jaringan</Kotak>
                    <Kotak tittle="pms" color="#26A55B" >Pemasaran</Kotak>
                    <Kotak tittle="mp" color="#C0A432" >Manajemen Pemasaran</Kotak>
                    <Kotak tittle="akl" color="#ED55AB" >Akuntansi dan Keuangan Lembaga</Kotak>
                    <Kotak tittle="dpb" color="#D23636" >Design Permodelan Busana</Kotak>
                </div>

            </section>
            <section className=' px-display mt-[10vh]'>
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
            <footer className='py-[3vh] bg-prim flex justify-around mt-[10vh]'>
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

function Kotak({ tittle, color, children ,to }) {
    const img = imageListCard[tittle];
    return (
        <Link to={to || `/jurusan/${tittle}`} >
            <motion.div whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 100 }} className='flex w-full h-full aspect-video md:aspect-square cursor-pointer'>
                {/* GARIS */}
                <div className={`w-[%] h-[100%] z-30`} style={{ backgroundColor: color }}></div>

                <div className='w-full h-full group bg-[#97AEBD] hover:bg-prim transition flex relative z-0'>
                    {
                        /* Background dengan opacity 10% */
                    }
                    <div className='absolute inset-0 opacity-10 group-hover:opacity-20' style={{
                        backgroundImage: `url("${img}")`,
                        backgroundSize: 'cover',
                        // Agar gambar menutupi area dengan benar
                        backgroundPosition: 'center',
                        // opacity: 0.1 // Gambar menjadi 10% transparan

                    }} />
                    {
                        /* Konten Teks */
                    }
                    <div className='relative w-full flex justify-center items-center px-[6%]'>
                        <h6 className='text-base lg:text-xl leading-4.5 font-semibold uppercase text-center cursor-pointer'>{children}</h6>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
