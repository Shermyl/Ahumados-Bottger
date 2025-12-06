import React from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { SwiperSlide, Swiper} from "swiper/react";
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation, Autoplay } from "swiper/modules";
import slide1 from "../../images/Manteca.jpeg";
import slide2 from "../../images/Banner.jpeg";
import slide3 from "../../images/Banner1.jpeg";

const HomeBanner = ()=>{
    return(
        <div className="container mt-3">
            <div className="homeBannerSection">
            <Slider 
                slidesPerWiew={1}
                spaceBetween={15}
                navigation={true}
                loop={false}
                autoplay={{
                    delay:2500,
                    disableOnInteraction: false,
                }}
                modules={[Navigation, Autoplay]}
                className="mySwiper"
            >
                <SwiperSlide>
                    <div className="item">
                        <img src={slide1} className="w-100" alt="Manteca"/>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="item">
                        <img src={slide2} className="w-100" alt="Banner principal"/>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="item">
                        <img src={slide3} className="w-100" alt="Otro banner"/>
                    </div>
                </SwiperSlide>
            </Slider>
            </div>
        </div>
    )
}

export default HomeBanner;