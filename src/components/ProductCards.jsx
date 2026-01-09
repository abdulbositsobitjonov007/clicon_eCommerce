import React from 'react'
import useGet from '../hooks/useGet';

function ProductCards() {

    const { data } = useGet({ url: "products" })
    const products = data?.data?.products;

    return (
        <div className='grid grid-cols-4'>
            {products?.slice(0, 8)?.map((el) => (
                <div className='h-74 max-w-75 p-4 w-full border border-gray-300' key={el.id}>
                    <a className='inline-block max-w-70.5 w-full h-full max-h-48' href={`/cart/${el.id}`}>
                        <img className=' w-full h-full object-contain' src={el.thumbnail} alt="" />
                    </a>
                    <p className='line-clamp-2'>{el.description}</p>
                    <p className='text-[#2DA5F3] font-semibold'>$ {el.price}</p>
                </div>
            ))}
        </div>
    )
}

export default ProductCards