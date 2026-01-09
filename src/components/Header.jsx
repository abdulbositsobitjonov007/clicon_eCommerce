import React from 'react'
import { FiSearch, FiShoppingCart } from 'react-icons/fi'
import { GoHeart, GoPerson } from 'react-icons/go'
import { Link } from 'react-router-dom'


function Header() {
    
   

    return (
        <header className='bg-[#1B6392] text-white fixed w-full top-0 z-10'>
            <nav className=''>
                <div className='container mx-auto flex justify-between items-center py-3'>
                    <p>Welcome to Clicon online eCommerce store. </p>
                    <div className='flex items-center gap-3'>
                        <ul className='flex items-center gap-3'>
                            <li>Follow us:</li>
                            <li><a href="#"></a><img src="/Twitter.svg" alt="" /></li>
                            <li><a href="#"></a><img src="/Facebook.svg" alt="" /></li>
                            <li><a href="#"></a><img src="/Pinterest.svg" alt="" /></li>
                            <li><a href="#"></a><img src="/Reddit.svg" alt="" /></li>
                            <li><a href="#"></a><img src="/Youtube.svg" alt="" /></li>
                        </ul>

                        <div className='rotate-90'>
                            <hr className='bg-[#FFFFFF] w-7' />
                        </div>

                        <select name="" id="">
                            <option value="">Eng</option>
                            <option value="">Rus</option>
                            <option value="">Uzb</option>
                        </select>
                        <select name="" id="">
                            <option value="">USD</option>
                            <option value="">RUB</option>
                            <option value="">UZS</option>
                        </select>
                    </div>
                </div>
                <hr />
                <div className='container mx-auto flex items-center justify-between py-5'>
                    <Link className='flex items-center gap-2 text-[32px] font-bold' to={"/"}>
                        <img src="/Icon.svg" alt="" />
                        CLICON
                    </Link>
                    <div className='max-w-158.5 w-full flex items-center'>
                        <input className='max-w-158.5 h-12 outline-none rounded-xs rounded-r-none w-full bg-white text-black pl-5' placeholder='Search for anything...' type="text" name="" id="" />
                        <span className='h-12 bg-white text-black w-full max-w-10 justify-center items-center flex rounded-xs rounded-l-none'>
                            <FiSearch className='w-5 h-5'/>
                        </span>
                    </div>
                    <div className='flex gap-6'>
                        <Link to={"cart"}>
                            <FiShoppingCart className='text-[28px]' />
                        </Link>
                        <Link to={"favourites"}>
                            <GoHeart className='text-[28px] text-red' />
                        </Link>
                        <Link to={"register"}>
                            <GoPerson className='text-[28px]' />
                        </Link>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header