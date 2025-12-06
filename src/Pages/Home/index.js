import HomeBanner from "../../Components/HomeBanner";
import banner1 from "../../assets/images/banner1.png";
import banner2 from "../../assets/images/banner2.png";
import Button from '@mui/material/Button';
import { IoIosArrowRoundForward } from "react-icons/io";
import React from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import {Navigation } from 'swiper/modules';
import Rating from '@mui/material/Rating';
import { AiOutlineFullscreen } from "react-icons/ai";
import ProductItem from "../../Components/ProductItem";
import HomeCat from "../../Components/HomeCat";

import banner3 from "../../assets/images/banner3.png";
import banner4 from "../../assets/images/banner4.png";

import newsLetterImg from "../../assets/images/meat.png";
import { IoMailOutline } from "react-icons/io5";


/*import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";*/



const Home = ()=>{


    return(
        <>
        <HomeBanner/>
        <HomeCat/>

        <section className="homeProducts">
            <div className="container">
                <div className="row">
                    <div className="col-md-3">
                        <div className="sticky">
                            <div className="banner">
                                <img src={banner1} className="cursor w-100" alt="producto"/>
                            </div>

                            <div className="banner mt-4">
                                <img src={banner2} className="cursor w-100" alt="producto"/>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-9 productRow">
                        <div className="d-flex align-items-center">
                            <div className="info w-75">
                                <h3 className="mb-0 hd">NUESTROS PRODUCTOS</h3>
                                <p className="text-light text-sml mb-0">Productos mas vendidos</p>
                            </div>

                            <Button className="viewAllBtn ms-auto">View All<IoIosArrowRoundForward/></Button>
                        </div>

                        <div className="product_row w-100 mt-4">
                            <Swiper
                                slidesPerView={4}
                                spaceBetween={0}
                                pagination={{
                                    clickable: true,
                                }}
                                modules={[Navigation]}
                                className="mySwiper"
                            >
                            <SwiperSlide>
                                <ProductItem/>
                            </SwiperSlide>

                            <SwiperSlide>
                                <ProductItem/>
                            </SwiperSlide>

                            <SwiperSlide>
                                <ProductItem/>
                            </SwiperSlide>

                            <SwiperSlide>
                                <ProductItem/>
                            </SwiperSlide>

                            <SwiperSlide>
                                <ProductItem/>
                            </SwiperSlide>
                            
                                
                            </Swiper>
                        </div>

                        

                        <div className="d-flex align-items-center mt-5">
                            <div className="info w-75">
                                <h3 className="mb-0 hd">NUEVOS PRODUCTOS</h3>
                                <p className="text-light text-sml mb-0">Nuevos productos con stock actualizado</p>
                            </div>

                            <Button className="viewAllBtn ms-auto">View All<IoIosArrowRoundForward/></Button>
                        </div>

                        <div className="product_row productRow2 w-100 mt-4 d-flex">
                            <ProductItem/>
                            <ProductItem/>
                            <ProductItem/>
                            <ProductItem/>
                            <ProductItem/>
                            <ProductItem/>
                            <ProductItem/>
                            <ProductItem/>
                        </div>


                        <div className="d-flex mt-4 mb-5 bannerSec">
                            <div className="banner">
                                <img src={banner3} className="cursor w-100" alt="producto"/>
                            </div>

                            <div className="banner">
                                <img src={banner4} className="cursor w-100" alt="producto"/>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>

        <section className="newsLetterSection mt-3 mb-3 d-flex align-items-center">
            <div className="container">
                <div className="row">
                    <div className="col-md-6">
                        <p className="text-white mb-1">Bienvenido a tu primer pedido</p>
                        <h3 className="text-white">Únete a nuestro boletín y obtén...</h3>
                        <p className="text-light">Únete a nuestra suscripción por correo electrónico<br/>ahora para recibir noticias futuras.</p>

                        <form>
                            <IoMailOutline/>
                            <input type="text" placeholder="Tu dirección de correo electrónico"/>
                            <Button>Suscribirme</Button>
                        </form>

                    </div>

                    <div className="col-md-6">
                        <img src={newsLetterImg} alt="Carne para newsletter"/>
                    </div>
                </div>
            </div>
        </section>


        


        </>
    )
}

export default Home;