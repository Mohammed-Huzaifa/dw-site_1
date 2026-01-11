"use client";
import { useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

const text = `Your potential deserves better. You’re building for the future, but traditional processes make it harder to move at the speed modern business demands.`;
const words = text.split('');

export default function Introduction() {
    const scrollTarget = useRef<HTMLDivElement>(null);
    
    const { scrollYProgress } = useScroll({ target: scrollTarget, offset:['start end','end end']});
    
    const [currentWord, setCurrentWord] = useState(0);
    const wordIndex = useTransform(scrollYProgress, [0,1], [0,words.length]);
    
    useEffect(()=>{
        wordIndex.on('change',(latest)=>{
            setCurrentWord(latest);
        })
    }, [wordIndex]);

    return <section className="py-32 lg:px-60">
        <div className="container">
            <div className="sticky top-20 md:top-28 lg:top-80">        
                <div className="text-4xl text-center items-center justify-center font-semibold font-heading leading-normal mt-10 lg:mt-14 mx-auto overflow-hidden">
                    <span className="text-[#575050]">
                        {words.map((word,wordIndex)=>(
                            <span key={wordIndex} className={twMerge("transition duration-500",wordIndex<currentWord && 'text-white')}>{`${word}`}</span>
                        ))}
                    </span>
                    <span className="text-white block pb-2">That&apos;s why we built <span className="font-light italic">Digiworks.</span></span>
                </div>
            </div>
            <div className="pt-2 h-[150vh]" ref={scrollTarget}></div>
        </div>
    </section>;
}
