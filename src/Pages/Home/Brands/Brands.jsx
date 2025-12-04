import React from 'react';
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import slide01 from '../../../assets/brands/amazon.png'
import slide02 from '../../../assets/brands/amazon_vector.png'
import slide03 from '../../../assets/brands/casio.png'
import slide04 from '../../../assets/brands/moonstar.png'
import slide05 from '../../../assets/brands/randstad.png'
import slide06 from '../../../assets/brands/star.png'
import slide07 from '../../../assets/brands/start_people.png'
import { Autoplay } from 'swiper/modules';

const brands = [slide01, slide02, slide03, slide04, slide05, slide06, slide07]

const Brands = () => {
   
    return (
        <div>
            <h3 className='text-center text-secondary font-extrabold text-4xl mb-7'>We've helped thousands of sales teams</h3>

            <Swiper className='max-w-6xl mx-auto shadow-gray-200 shadow-lg rounded-lg bg-accent/20 items-center' loop={true} slidesPerView={3} centeredSlides={true} spaceBetween={30} grabCursor={true} modules={[Autoplay]} autoplay={{
                delay: 1500, disableOnInteraction: false
            }}>
                {
                    brands.map((logo, index) => <SwiperSlide key={index}>
                        <img className='p-6' src={logo} alt="" />
                    </SwiperSlide>)
                }
            </Swiper>
        </div>
    );
};

export default Brands;