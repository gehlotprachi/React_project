import React,{useEffect,useState,useRef} from "react";
import Card from "./card";
import isAtTop from "react";
import componentRef from 'react';

export default function Delivery() {
    const [data, setdata] = useState([]);

    const elementRef = useRef(null);
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (elementRef.current) {
                const { top } = elementRef.current.getBoundingClientRect();
                setIsSticky(top <= 0);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    const fetchTopResturant = async () => {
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
        <div className="max-w-[1200px] mx-auto"  ref={componentRef}>
            <div className="flex my-3 items-center justify-between">
                <div className="text-[25px]">Resturant with online food delivery in jodhpur</div>
                <div className={isAtTop ? 'fixed-top-0 z-[99999] bg-white w-full left-0':''}>
                    <div className="max-w-[1200px] max-auto flex my-4 gap-3 border border-red-300">
                        <div className="p-3 rounded-md shadow">Filter</div>
                        <div className="p-3 rounded-md shadow">Sort By</div>
                    </div>
                    <div />
                    <div className="grid grid-cols-4 gap-3"></div>
                    {
                        data.map(
                            (d, i) => {
                                return <Card {...d} />
                            }
                        )
                    }
                </div>
            </div>
        </div>
    )
}