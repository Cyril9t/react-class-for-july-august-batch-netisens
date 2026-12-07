import { useState } from "react";
import PaymentsMethod from "./Payments/Payments";
import ShippingForm from "./Shipping/Shipping";
import ShipSummary from "./ShipSummary/ShipSummary";


// const details = []

function Order() {
    const [pages, setPage] = useState("")

    const [details, setDetails] = useState([])

    return ( 
        <div>

            {pages === "" && (
            <ShippingForm setDetails={setDetails} setPage={setPage}/>
            )}
            
            {pages === "payment" && (
            <PaymentsMethod setPage={setPage} setDetails={setDetails}/>
            )}
            
            {pages === "shipSummary" && (
            <ShipSummary details={details} setPage={setPage} />
            )}
            
        </div>
     );
}

export default Order;