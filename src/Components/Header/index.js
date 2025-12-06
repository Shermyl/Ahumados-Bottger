import { Link } from 'react-router-dom';
import Logo from '../../assets/images/logo.png';
import Button from '@mui/material/Button';
import CountryDropdown from '../CountryDropdown';
import { FiUser } from "react-icons/fi";
import { IoBagOutline } from "react-icons/io5";
import SearchBox from './SearchBox';
import Navigation from './Navigation';
import { useContext } from 'react';
import { MyContext } from '../../App';




const Header = ()=>{

    const context = useContext(MyContext)

    return(
        <>
            <div className="headerWrapper">
                <div className="top-strip bg-wineBerry">
                    <div className="container">
                        <p className="mb-0 mt-0 text-center">Promociones de hasta <b>50%</b>!!</p>
                    </div>
                </div>

                <header className="header">
                    <div className="container">
                        <div className="row">
                            <div className="logoWrapper d-flex align-items-center col-sm-1">
                                <Link to={'/'}><img src={Logo} alt='Logo' /></Link>
                            </div>

                            <div className='col-sm-10 d-flex align-items-center part2'>
                                <CountryDropdown/>
                                <SearchBox/>


                                <div className='part3 d-flex align-items-center ms-auto'>
                                    <Button className='circle me-3'><FiUser/> </Button>
                                    <div className='ms-auto cartTab d-flex align-items-center'>
                                        <span className='price'>s/5.30</span>
                                        <div className='position-relative ms-2'>
                                            <Button className='circle'><IoBagOutline/> </Button>
                                            <span className='count d-flex align-items-center justify-content-center'>1</span>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </header>


                <Navigation/>

            </div>
        </>
    )
}

export default Header;