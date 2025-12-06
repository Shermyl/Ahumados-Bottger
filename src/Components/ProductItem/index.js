import { AiOutlineFullscreen } from "react-icons/ai";
import Button from '@mui/material/Button';
import Rating from '@mui/material/Rating';
import { IoIosHeartEmpty } from "react-icons/io";


const ProductItem =()=>{
    return(
        <div className="item productItem">
            <div className="imgWrapper">
                <img src="https://i.pinimg.com/1200x/75/26/4b/75264bc72d8c89518bafe23cc84a6ad4.jpg" className="w-100" alt="prueba-img"/>

                    <span className="badge badge-primary">Compra ya!</span>

                    <div className="actions">
                        <Button><AiOutlineFullscreen/></Button>
                        <Button><IoIosHeartEmpty style={{fontSize:'20px'}}/></Button>
                    </div>

                </div>

                <div className="info">
                    <h4>Descubre los secretos de la carne ahumada.</h4>
                    <span className="text-success d-block">En stock</span>
                    <Rating className="mt-2 mb-2" name="read-only" value={5} readOnly size="small" precision={0.5} /
                    >
                        <div className="d-flex">
                            <span className="netPrice text-danger ms-2">S/ 27.00</span>
                        </div>
                    </div>
                </div>
    )
}

export default ProductItem