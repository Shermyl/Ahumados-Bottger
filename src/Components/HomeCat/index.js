import React, { useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import {Navigation } from 'swiper/modules';


const HomeCat = () => {

    const [itemBg, setItemBg] = useState([
        '#fffceb',
        '#ecffec',
        '#feefea',
        '#fff3eb',
        '#fff3ff',
        '#f2fce4',
        '#feeeea',
        '#fffceb',
        '#feeeea',
        '#ecffec',
        '#feeeea',
        '#fff3eb',
        '#fff3ff',
        '#f2fce4',
        '#feeeea',
        '#fffceb',
        '#feeeea'
    ]);

    return (
        <section className="homeCat">
            <div className="container">
            <h3 className="mb-3 hd">Categorias</h3>
                <Swiper
                    slidesPerView={10}
                    spaceBetween={8}
                    navigation={true}
                    slidesPerGroup={3}
                    modules={[Navigation]}
                    className="mySwiper"
                >
                {
                    itemBg?.map((item,index)=>{
                        return(
                            <SwiperSlide>
                            <div className="item text-center cursor" style={{background:item}}>
                                <img src="https://tse4.mm.bing.net/th/id/OIP.ihgCuEPTZkWYGMcsrusa5wAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" className="w-100" alt="categoria"/>
                                <h4>carne</h4>
                            </div>
                            </SwiperSlide>
                        )
                    })
                }

                    


                </Swiper>
            </div>
        </section>
    )
}

export default HomeCat;