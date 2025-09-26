import ItemDetailPage from "../components/detailProductInfoComponent/ItemDetailPage.jsx"
import { useLocation } from "react-router-dom";
export default function ProductDetail(){
    const { state: product } = useLocation();
    console.log("PRODUCT DETAIL",product);
    
    return(
        <>
            <ItemDetailPage item={product} />
        </>
    )

};