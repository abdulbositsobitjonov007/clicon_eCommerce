
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';



// import required modules
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import useGet from '../hooks/useGet';
import { FaArrowRightLong } from 'react-icons/fa6';

export default function SwiperFade() {

    const { data } = useGet({ url: "products" })
    const products = data?.data?.products;

    return (
        <>
            <Swiper
                spaceBetween={30}
                loop={true}
                effect={'fade'}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                pagination={{
                    clickable: true,

                }}
                modules={[EffectFade, Pagination, Autoplay]}
                className="mySwiper"
            >
                <div className='flex h-full w-full justify-baseline'>
                    {
                        products?.map((el) => (
                            <SwiperSlide className='h-full w-full'>
                                <div className=' w-89 h-full flex flex-col gap-3'>
                                    <div className='flex items-center gap-1 text-[#2484C2]'>
                                        <span>
                                            <hr className='w-5' />
                                        </span>
                                        <p>{el.warrantyInformation}</p>
                                    </div>
                                    <h1 className='text-[48px] line-clamp-2 leading-12.5 font-semibold'>{el.title}</h1>
                                    <p className='line-clamp-2'>{el.description}</p>
                                    <span className='w-full max-w-47.75 h-14 pt-5'>
                                        <a className='' href={`/cart/${el.id}`}>
                                            <button className='cursor-pointer w-full max-w-47.75 h-14 bg-[#FA8232] flex justify-center items-center text-white gap-2'>
                                                SHOP NOW <FaArrowRightLong className='text-[24px]' />
                                            </button>
                                        </a>
                                    </span>


                                </div>
                                <div className='max-w-90.5 w-full'>
                                    <img className=' w-full' src={el.thumbnail} />
                                </div>

                            </SwiperSlide>
                        ))
                    }
                </div>

            </Swiper>
        </>
    );
}
