import { TbMeat } from "react-icons/tb";
import { MdOutlineDeliveryDining } from "react-icons/md";
import { CiBadgeDollar } from "react-icons/ci";
import { Link } from "react-router-dom";
import { FaFacebookF } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";



const Footer = ()=> {
    return(
        <footer>
            <div className="container">
                <div className="topInfo row">
                    <div className="col d-flex align-items-center">
                        <span><TbMeat/></span>
                        <span className="ms-2">Productos frescos todos los días</span>
                    </div>
                    <div className="col d-flex align-items-center">
                        <span><MdOutlineDeliveryDining/></span>
                        <span className="ms-2">Delivery gratuita</span>
                    </div>
                    <div className="col d-flex align-items-center">
                        <span><CiBadgeDollar/></span>
                        <span className="ms-2">El mejor precio del mercado</span>
                    </div>
                </div>

                <div className="row mt-5 linksWrap">
                    <div className="col">
                        <h5>AHUMADOS</h5>
                        <ul>
                            <li><Link to="#">Cecina</Link></li>
                            <li><Link to="#">Tocino</Link></li>
                            <li><Link to="#">Chorizo</Link></li>
                            <li><Link to="#">Costillas Ahumadas</Link></li>
                        </ul>
                    </div>

                    <div className="col">
                        <h5>DERIVADOS</h5>
                        <ul>
                            <li><Link to="#">Matenca</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="copyright mt-3 pt-3 pb-3 d-flex">
                <p className="mb-0">Derechos de autor 2025. Todos los derechos reservados</p>
                    <ul className="list list-inline ms-auto mb-0">
                        <li className="list-inline-item">
                        <Link to="#"><FaFacebookF /></Link>
                        </li>

                        <li className="list-inline-item">
                        <Link to="#"><FaWhatsapp /></Link>
                        </li>

                        <li className="list-inline-item">
                        <Link to="#"><FaInstagram /></Link>
                        </li>
                    </ul>
                </div>

            </div>
        </footer>
    )
}

export default Footer