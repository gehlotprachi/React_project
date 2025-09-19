import React, { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { FaArrowLeftLong } from "react-icons/fa6";
import Card from "./card";


export default function TopResturant() {
  const [data,setdata]=useState([]);
    const fetchTopResturant = async () =>{
        const response = fetch('https://localhost:5000/top-resturant-chains');
        
        const apiData = (await response).json();
        setdata(apiData);
    }

    useEffect(
        () => {
            fetchTopResturant();
        }
    )
       
 return (
        <div className="max-w-[1200px] mx-auto ">
            <div className="flex my-3 items-center justify-between">
                <div className="text-[25px]">Top Resturant chains in jodhpur</div>
                <div className="flex ">
                    <div className="cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2">
                        <FaArrowLeftLong/>
                    </div>
                    <div className="cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2">
                        <FaArrowRight/>
                    </div>
                  </div>
                </div>
                <div className="flex gap-5 overflow-hidden">
                    {
                          data.map(
                            (d,i)=>{
                                return <Card {...d} key={i}/>
                            }
                          )
                    }
                  <Card/>
                </div>
                 <hr className="my-6 border-[1px]"></hr>
                </div>
                
                )
            }
            
        