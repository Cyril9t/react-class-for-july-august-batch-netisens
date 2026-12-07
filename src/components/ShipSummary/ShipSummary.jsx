function ShipSummary({setPage, details}) {
    console.log(details)
    return ( 
<div className="flex justify-center items-center mt-30">

        <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <p className="text-2xl font-bold font-mono">
                Please Confirm your Shipping details before proceeding to placing order
            </p>

            <div className="border-2 border-dotted border-purple-900 p-5 mt-4 rounded-xl">
                {details.map((info)=>{
                    return(
                        <div>
                        <p>First Name : <span>{info.firstName}</span></p> 
                        <p>Last Name : <span>{info.lastName}</span></p> 
                        <p>Address 1 : <span>{info.address1} </span></p> 
                        <p>Address 2 : <span>{info.address2}</span></p> 
                        <p>City : <span>{info.city}</span></p> 
                        <p>State : <span>{info.state}</span></p> 
                        <p>Zip Code : <span>{info.zipCode}</span></p> 
                        <p>Payment Method : <span>Card</span></p>  
                        </div>
                    )
                })}
            </div>

            <button  onClick={() => {

                setPage("")
                alert("Order Taken.....")
            }
                } className="flex justify-center  gap-2 items-center  p-2 rounded-xl bg-purple-900 text-white w-full font-semibold mt-7">
                Proceed to Place Order  <span className="mb-1 font-bold text-2xl"> →</span>
            </button>
        </div>
</div>
     );
}

export default ShipSummary;