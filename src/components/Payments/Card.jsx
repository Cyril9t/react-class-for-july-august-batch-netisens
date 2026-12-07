import { useState } from "react";

function CardDetails({ cardDetails, setCardDetails, showError}) {

  


  
  

    const handleChange = (e) => {
        const {name, value} = e.target;
        setCardDetails((prev) => ({...prev, [name]: value}))
    }

  
  return (


    <form  className="mt-6">

     {showError && ( <small className="text-[red] font-bold" > All fields are required</small>)}

    <div className="flex flex-col gap-3">

      <div className="flex flex-col">
        <label  className="font-semibold">
          Cards Number
        </label>
        <input
          name="cardNumber"
          value={cardDetails.cardNumber}
          onChange={handleChange}
          type="text"
          placeholder="09223 89899 93002 "
          className="pl-3 border-1 border-[#0000001a] rounded-[6px] p-1 font-semibold text-4px"
        />
     
      </div>
        
      <div className="flex flex-col">
        <label  className=" font-semibold">
          Cards Holder Name
          
        </label>
        <input
          name="name"
          value={cardDetails.name}
          onChange={handleChange}
          type="text"
          placeholder="Kyle west chan"
          className="pl-3 border-1 border-[#0000001a] rounded-[6px] p-1 font-semibold text-4px"
        />
     
      </div>
        <p className="font-semibold">Expiry</p>

      <div className="flex gap-6">
        <div className="flex flex-col gap-2">
          <input
            name="month"
            value={cardDetails.month}
            onChange={handleChange}
            type="text"
            placeholder="MM"
            className="pl-3 border border-[#0000001a] rounded-[6px] p-1 font-semibold text-4px"
          />
        </div>

        <div className="flex flex-col gap-2">
         <input
            name="year"
            value={cardDetails.year}
            onChange={handleChange}
            type="text"
            placeholder="YYY"
            className="pl-3 border border-[#0000001a] rounded-[6px] p-1 font-semibold text-4px"
          />
        </div>
        <div className="flex flex-col gap-2">
          <input
            name="cvv"
            value={cardDetails.cvv}
            onChange={handleChange}
            type="text"
            placeholder="CVV"
            className="pl-3 border border-[#0000001a] rounded-[6px] p-1 font-semibold text-4px"
          />
        </div>
      </div>
    </div>
           
    
    
    </form>
  );
}

export default CardDetails;
