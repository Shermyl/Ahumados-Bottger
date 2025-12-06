import Button from '@mui/material/Button';
import { IoIosMenu } from "react-icons/io";
import { FaAngleDown } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { FaAngleRight } from "react-icons/fa";


const Navigation = ()=>{

    const [iopenSidebarVal, setisopenSidebarVal] = useState(false);

    return(
        <nav>
            <div className='container'>
                <div className='row'>
                    <div className='col-sm-2 navPart1'>
                        <div className='catWrapper'>
                            <Button className='allCatTab align-items-center' onClick={()=> setisopenSidebarVal(!iopenSidebarVal)}>
                                <span className='icon1 me-2'><IoIosMenu/></span>
                                <span className='text'>Todas las Categorías</span>
                                <span className='icon2 ms-2'><FaAngleDown/></span>
                            </Button>

                            <div className={`sidebarNav ${iopenSidebarVal === true ? 'open' : ''}`}>
                                <ul>
                                    <li><Link to="/"><Button>Ahumados<FaAngleRight className='ms-auto'/></Button></Link>
                                        <div className='submenu'>
                                            <Link to="/producto/cecina"><Button>Cecina</Button></Link>
                                            <Link to="/producto/tocino"><Button>Tocino</Button></Link>
                                            <Link to="/producto/chorizo"><Button>Chorizo</Button></Link>
                                            <Link to="/producto/costillas"><Button>Costillas Ahumadas</Button></Link>
                                        </div>
                                    </li>
                                    <li><Link to="/"><Button>Derivados<FaAngleRight className='ms-auto'/></Button></Link>
                                        <div className='submenu'>
                                            <Link to="/producto/manteca"><Button>Manteca</Button></Link>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className='col-sm-10 navPart2 d-flex align-items-center'>
                        <ul className='list list-inline ms-auto'>
                            <li className='list-inline-item'><Link to="/"><Button>Home</Button></Link></li>
                            <li className='list-inline-item'><Link to="/"><Button>Tienda</Button></Link>
                                <div className='submenu shadow'>
                                    <Link to="/"><Button>Cecina</Button></Link>
                                    <Link to="/"><Button>Tocino</Button></Link>
                                    <Link to="/"><Button>Trocitos</Button></Link>
                                    <Link to="/"><Button>Chorizo</Button></Link>
                                    <Link to="/"><Button>Manteca</Button></Link>
                                    <Link to="/"><Button>Costillas Ahumadas</Button></Link>
                                </div>
                            </li>
                            <li className='list-inline-item'><Link to="/"><Button>Carnes</Button></Link>
                                <div className='submenu shadow'>
                                    <h6>Ahumados</h6>
                                    <Link to="/producto/cecina"><Button>Cecina</Button></Link>
                                    <Link to="/producto/tocino"><Button>Tocino</Button></Link>
                                    <Link to="/producto/chorizo"><Button>Chorizo</Button></Link>
                                    <Link to="/producto/costillas"><Button>Costillas Ahumadas</Button></Link>

                                    <h6>Derivados</h6>
                                    <Link to="/producto/manteca"><Button>Manteca</Button></Link>
                                </div>
                            </li>
                            <li className='list-inline-item'><Link to="/"><Button>Blog</Button></Link>
                            
                            </li>
                            <li className='list-inline-item'><Link to="/"><Button>Contacto</Button></Link>
                            
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navigation;