import React, { useContext, useEffect } from 'react';
import Button from '@mui/material/Button';
import { FaAngleDown } from "react-icons/fa6";
import Dialog from '@mui/material/Dialog';
import { IoIosSearch } from "react-icons/io";
import { MdClose } from "react-icons/md";
import { useState } from 'react';
import Slide from '@mui/material/Slide';
import { MyContext } from '../../App';

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});


const CountryDropdown=()=>{

    const [isOpenModal, setisOpenModal] = useState(false)
    const [selectedTab, setseletedTab] = useState(null)
    const [countryList, setCountryList] = useState([])

    const context = useContext(MyContext)

    const selectCountry = (index, country)=> {
        setseletedTab(index)
        setisOpenModal(false)
        // usa la función del contexto (nota: mantuve el nombre tal como lo usas en tu contexto)
        if (context?.setseletedCountry) context.setseletedCountry(country)
    }

    useEffect(() => {
        setCountryList(context?.countryList || [])
    }, [context?.countryList])

    const currentName = context?.seletedCountry || (selectedTab !== null ? countryList[selectedTab] : 'Puerto M.')

    

    return(
        <>
            <Button className='countryDrop' onClick={()=>setisOpenModal(true)}>
                <div className='info d-flex flex-column'>
                    <span className='label'>Tu ubiación</span>
                    <span className='name'>Puerto M.</span>
                </div>
                <span className='ml-auto'><FaAngleDown/></span>
            </Button>

            <Dialog open={isOpenModal} onClose={()=>setisOpenModal(false)} className='locationModal' TransitionComponent={Transition}>
                <h4 className='mb-0'>Elige tu lugar de entrega</h4>
                <p>Introduce tu dirección y especifícala</p>
                <Button className='close_'onClick={()=>setisOpenModal(false)}><MdClose/></Button>

                <div className='headerSearch w-100'>
                    <input type='text' placeholder='Busca tu ubicación...' />
                    <Button><IoIosSearch/></Button>
                </div>

                <ul className='countryList mt-3'>
                    <li><Button onClick={()=>setisOpenModal(false)}>Tambopata</Button></li>
                    <li><Button onClick={()=>setisOpenModal(false)}>Manu</Button></li>
                    <li><Button onClick={()=>setisOpenModal(false)}>Tahuamanu</Button></li>
                    <li><Button onClick={()=>setisOpenModal(false)}>Puerto M.</Button></li>
                </ul>

            </Dialog>
        </>
    )
}

export default CountryDropdown;