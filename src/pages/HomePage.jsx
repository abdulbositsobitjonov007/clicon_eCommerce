import React from 'react'
import useGet from '../hooks/useGet'
import SwiperFade from '../components/SwiperFade';
import { FaArrowRightLong } from 'react-icons/fa6';
import ProductCards from '../components/ProductCards';
import { LuEye } from 'react-icons/lu';
import { GoHeart } from 'react-icons/go';
import { FiShoppingCart } from 'react-icons/fi';

function HomePage() {

    const { data } = useGet({ url: "products" })
    const products = data?.data?.products;
    console.log(products);
    

    return (
        <section className='pt-38'>
            <div className='container mx-auto'>
                <div className='flex items-center justify-between gap-7 w-full h-full'>
                    <SwiperFade className="h-full w-full"/>
                    <div className='flex flex-col gap-7'>
                        <div className='bg-black flex pl-10 pt-10'>
                            <div className='flex flex-col gap-2 '>
                                <p className='text-[#EBC80C]'>Summer Sales</p>
                                <h1 className='text-[24px] whitespace-nowrap text-white w-full max-w-40'>New Google <br /> Pixel 6 Pro</h1>
                                <div className='pb-5'>
                                    <button className='cursor-pointer w-full max-w-47.75 h-14 bg-[#FA8232] flex justify-center items-center text-white gap-2'>
                                        SHOP NOW <FaArrowRightLong className='text-[24px]' />
                                    </button>
                                </div>
                            </div>
                            <div className='flex justify-end items-end'>
                                <img src="/image 5.png" alt="" />
                            </div>
                        </div>
                        <div className='flex items-center justify-center gap-8 py-10 bg-[#F2F4F5]'>
                            <div>
                                <img src="/image 4.png" alt="" />
                            </div>
                            <div className='flex flex-col gap-2'>
                                <h1 className='text-[24px] max-w-42 w-full'>Xiaomi FlipBuds Pro</h1>
                                <p className='text-[#2DA5F3] font-semibold'>$299 USD</p>
                                <div>
                                    <button className='cursor-pointer w-full max-w-47.75 h-14 bg-[#FA8232] flex justify-center items-center text-white gap-2'>
                                        SHOP NOW <FaArrowRightLong className='text-[24px]' />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='border border-gray-300 my-10 flex items-center justify-between'>
                    <div className='flex items-center gap-5 p-8'>
                        <div>
                            <img src="/Package.svg" alt="" />
                        </div>
                        <div>
                            <p className='text-[18px] font-semibold'>Fasted Delivery</p>
                            <p>Delivery in 24/H</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-5 p-8'>
                        <div>
                            <img src="/Trophy.svg" alt="" />
                        </div>
                        <div>
                            <p className='text-[18px] font-semibold'>24 Hours Return</p>
                            <p>100% money-back guarantee</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-5 p-8'>
                        <div>
                            <img src="/CreditCard.svg" alt="" />
                        </div>
                        <div>
                            <p className='text-[18px] font-semibold'>Secure Payment</p>
                            <p>Your money is safe</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-5 p-8'>
                        <div>
                            <img src="/Headphones.svg" alt="" />
                        </div>
                        <div>
                            <p className='text-[18px] font-semibold'>Support 24/7</p>
                            <p>Live contact/message</p>
                        </div>
                    </div>
                </div>

                <div className='flex'>
                    <div>
                        {products?.slice(6, 7)?.map((el) => (
                            <div className='h-148 max-w-75 p-4 w-full border flex flex-col gap-2 border-gray-300' key={el.id}>
                                <a className='inline-block w-full h-full max-h-67' href={`/cart/${el.id}`}>
                                    <img className=' w-full h-full object-contain' src={el.thumbnail} alt="" />
                                </a>
                                <div className='flex items-center gap-2'>
                                    <div className='flex items-center'>
                                        <img src="public/Star.svg" alt="" />
                                        <img src="public/Star.svg" alt="" />
                                        <img src="public/Star.svg" alt="" />
                                        <img src="public/Star.svg" alt="" />
                                        <img src="public/Star.svg" alt="" />
                                    </div>
                                    <p> (52,677) </p>
                                </div>
                                <p className='line-clamp-2'>{el.description}</p>
                                <div className='flex items-center gap-3'>
                                    <p className='text-[#5f5f5f] font-semibold line-through'>$ {el.price}</p>
                                    <p className='text-[#2DA5F3] font-semibold'>$ {(el.price * (100 - el.discountPercentage) / 100).toFixed(2)}</p>
                                </div>
                                <p className='text-[grey] text-[14px]'>{el.description}</p>
                                <div className='flex items-center justify-between pt-5 gap-4'>
                                    <div className='p-3 cursor-pointer bg-[#FFE7D6]'>
                                        <GoHeart className='text-[24px]'/>
                                    </div>
                                    <button className='flex justify-center text-[white] cursor-pointer items-center gap-2 h-12 max-w-45 w-full bg-[#FA8232]'><FiShoppingCart />Add to card</button>
                                    <div className='p-3 cursor-pointer bg-[#FFE7D6]'>
                                        <LuEye className='text-[24px]'/>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <ProductCards/>
                </div>
            </div>
        </section>
    )
}

export default HomePage