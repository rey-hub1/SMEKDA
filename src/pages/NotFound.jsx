// src/pages/NotFound.js

import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

// const imageList = [
//     "/jurusan/corousel/1.png",
//     "/jurusan/corousel/2.png",
//     "/jurusan/corousel/3.png",
//     "/jurusan/corousel/4.png",
//     "/jurusan/corousel/5.png",
//     "/jurusan/corousel/6.png",
//     "/jurusan/corousel/7.png",
// ]
export default function NotFound() {
    return (
        <>
            <div className='pt-[10vh] px-[6vw]'>
                <motion.div whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }} className="w-10 h-10 bg-amber-300">
                    </motion.div>
            </div>
        </>
    );
}
