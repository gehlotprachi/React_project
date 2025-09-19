import React, { useState } from "react";
import { SlArrowDown } from "react-icons/sl";
import { IoSearchOutline } from "react-icons/io5";
import { CiDiscount1 } from "react-icons/ci";
import { LuBadgeHelp } from "react-icons/lu";
import { CiShoppingCart } from "react-icons/ci";
import { GoSignIn } from "react-icons/go";

export default function Header() {
  const [toggle, setToggle] = useState(false);

  const showSideMenu = () => {
    console.log('Hii');
    setToggle(true);
  }

  const hideSidemenu = () => {
    setToggle(false);
  }

  const links = [
    {
      icon: <IoSearchOutline />,
      name: "Search"
    },
    {
      icon: <CiDiscount1 />,
      name: "Offers",
      sup:"New"
    },
    {
      icon: <LuBadgeHelp/>,
      name: "Help"
    },
    {
  icon: <GoSignIn/>,
  name: "SignIn"
},
{
  icon: <CiShoppingCart/>,
  name: "cart",
  sup:0
},

  ]
  return (
    <>
      <div className="black-overlay w-full h-full fixed duration-500" onClick={hideSidemenu} style={{
        opacity: toggle ? 1 : 0,
        visibility: toggle ? 'visible' : 'hidden'
      }}>
        <div onClick={(e) => {
          e.stopPropagation();
        }} className="w-[500px] bg-white h-full absolute duration-[400ms]" style={{
          left: toggle ? '0%' : '-100%'
        }}>

        </div>
      </div>
      <header className="p-3 shadow-xl sticky top-0 bg-white z-[9999]">
        <div className="max-w-[1200px] mx-auto  flex items-center">
          <div className="w-[100px]">
            <img src="images/logo.png" className="w-full" alt="" />
          </div>
          <div className="">
            <span className="font-bold  border-b-[3px] border-[black]">Ratanada</span> Jodhpur,Rajasthan, India
            <SlArrowDown onClick={showSideMenu} fontSize={25} className='inline text-[#fc8019] cursor-pointer' />
          </div>
          <nav className="flex list-none gap-10 ml-auto font-semibold text-[18px]">
            {
              links.map(
                (link, index) => {
                  return(
                  <li key={index} className="flex cursor-pointer hover:text-[#fc8019] items-center gap-3">
                   {link.icon} 
                   {link.name}
                   <sup>{link.sup}</sup>
                    </li>
                  )
                }
              )
            }
          </nav>
        </div>
      </header>
    </>
  )
}


