import React, { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { FaArrowLeftLong } from "react-icons/fa6";

export default function Category() {
    const [slide, setslide] = useState(0);
    const [Categories, setCategory] = useState([]);

    const fetchCategory = async () => {
        const response = await fetch("https://localhost:5000/categories");
        const data = await response.json();
        setCategory(data);
    }

    useEffect(
        () => {
            fetchCategory();
        },[]
    )

    const nextSlide = () => {
        if(Categories - 8 == slide) return false;
       setslide(slide+3);
    }

    const prevSlide = () => {
        if(slide == 0) return false;
       setslide(slide-3);
    }
        return(
        <div className="max-w-[1200px] mx-auto  ">
        <div className="flex my-3 items-center justify-between">
            <div className="text-[25px]" >What's on your mind?</div>
                <div className="flex ">
                   <div className="cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] 
                   rounded-full mx-2" onClick={prevSlide}>
                    <FaArrowLeftLong /></div>
                    <div className="cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] 
                    rounded-full mx-2" onClick={nextSlide}>
                        <FaArrowRight/></div>
                </div>
            
        </div>
        <div className="flex  overflow-hidden">
{
    Categories.map(
        (cat,index) => {
            return(
                <div style={
                    {
                        transform: `translateX(-${slide * 100}%)`
                    }
                } key = {index} className="w-[150px] shrink-0 duration-500">
                       <img src={"https://localhost:5000/images" + cat.image} alt=""/>

                    </div>
            )
        }
    )
}
        </div>
        <hr className="my-6 border-[1px]"></hr>
        </div>
        
    )
}