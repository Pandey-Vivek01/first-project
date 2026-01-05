import React from 'react'
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link , matchPath , useLocation } from 'react-router-dom';
import logo from "../../assets/logo/Logo (2).png";


const Navbar = () => {
  return (
    <div className='flex h-14 items-center justify-center border-white border-b-[1px] transition-all duration-200'>
      <div className='flex w-11/12 max-w-maxContent items-center justify-between'>
        {/*logo*/}
          
             <img src={logo} alt="Logo" width={160} height={160} loading='lazy' />
          
      </div>
      
    </div>
  )
}

export default Navbar
