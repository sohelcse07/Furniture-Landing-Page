import React from 'react'
import Rating from '../../components/Rating'

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Navigation, Pagination } from 'swiper/modules';
import { reviews } from '../../utils/reviews';

function Testimonials() {
  return (
    <section className='my-30 max-w-screen-2xl container mx-auto py-6 px-8'>
      <div className='text-center mb-12'>
        <h3 className="text-primary text-lg font-semibold uppercase mb-4">Testimonials</h3>
        <h1 className='text-4xl font-bold mb-4 '>Our Client Reviews</h1>
      </div>

      <Swiper
        slidesPerView={1}
        spaceBetween={10}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
        modules={[Pagination, Navigation]}
        className="mySwiper relative"
        onInit={(swiper) => {
          // Navigation button customize
          const prev = swiper.el.querySelector('.swiper-button-prev');
          const next = swiper.el.querySelector('.swiper-button-next');

          [prev, next].forEach(btn => {
            if (btn) {
              btn.classList.add(
                'px-4', 'py-2', 'ring-1', 'ring-primary',
                'hover:bg-primary', 'hover:text-white',
                'bg-white', 'text-black', 'text-lg',
                'rounded-full', 'transition', 'duration-300'
              );
            }
          });
        }}
      >
        {
          reviews.map((review, index) => (
            <SwiperSlide
              key={index}
              className='bg-no-repeat bg-cover rounded-lg'
              style={{ backgroundImage: `url(${review.coverImg})` }}
            >
              <div className="md:h-[547px] flex justify-center items-center mb-4">
                <div className='mt-16 mb-5 bg-white border rounded-xl md:w-4/5 w-full p-4 relative'>
                  <img
                    src={review.image}
                    alt={review.name}
                    className="size-20 absolute -top-5 left-1/2 -translate-x-1/2 rounded-full ring-2 ring-primary object-cover"
                  />
                  <div className='mt-16 text-center'>
                    <h3 className="text-lg font-semibold dark:text-black">{review.name}</h3>
                    <p className="mb-3 dark:text-black">Verified Customer</p>
                    <p className='text-gray-500 dark:text-black mb-4'>"{review.review}"</p>
                    <div className='w-full mx-auto mb-2 flex items-center justify-center text-center'>
                      <Rating rating={review.rating} />
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))
        }
      </Swiper>
    </section>
  )
}

export default Testimonials
