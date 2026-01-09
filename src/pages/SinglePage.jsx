import React from 'react'
import { useParams } from 'react-router-dom'
import useGet from '../hooks/useGet'
import SwiperImages from '../components/SwiperImages'

function SinglePage() {

  const { id } = useParams("id")

  const { data } = useGet({ url: "products", id: id })

  const singleProduct = data?.data
  console.log(singleProduct);


  return (
    <section className='pt-40'>
      <div className='container mx-auto'>
         <div>
          <SwiperImages/>
         </div>
      </div>
    </section>
  )
}

export default SinglePage