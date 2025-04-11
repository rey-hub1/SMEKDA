// src/pages/NotFound.js

import React from 'react';
import { Card, CardContent } from "@/components/ui/card"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

const imageList = [
    "/jurusan/corousel/1.png",
    "/jurusan/corousel/2.png",
    "/jurusan/corousel/3.png",
    "/jurusan/corousel/4.png",
    "/jurusan/corousel/5.png",
    "/jurusan/corousel/6.png",
    "/jurusan/corousel/7.png",
]
export default function NotFound() {
    return (
        <>
            <div className='pt-[10vh] px-[6vw]'>


                <Carousel className="w-full max-w-[80vw]">
                    <CarouselContent className="-ml-1">
                        {imageList.map((image, index) => (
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
        </>
    );
}
