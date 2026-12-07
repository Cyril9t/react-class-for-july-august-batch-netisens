import { FiCreditCard } from "react-icons/fi";
import { LuWallet, LuLandmark } from "react-icons/lu";
import Bank from "./Bank";
import { useState } from "react";
import CardDetails from "./Card";
import WalletAddress from "./wallet";

const options = [
  {
    method: "Card",
    icon: <FiCreditCard size={30}/>,
    id: 0,
  },
  {
    method: "Wallet",
    icon: <LuWallet size={30} />,
    id: 1,
  },
  {
    method: "Transfer",
    icon: <LuLandmark size={30}/>,
    id: 0, 
  },
];
function PaymentsMethod({setPage}) {

  const [cardDetails, setCardDetails] = useState({
    name: "",
    cardNumber: "",
    month: "",
    year: "",
    cvv: "",
  });
    const [payment, setPayment] = useState("card")
const [showError, setShowError] = useState(false)

      const handleSubmit = () => {
            

            console.log(cardDetails)

            if(!cardDetails.name || !cardDetails.month || !cardDetails.year || !cardDetails.cvv || !cardDetails.cardNumber){
                // setShowButton(false) 
                setShowError(true)
                return 
            } 

            setPage("shipSummary")
         
            
    }

  return (
    <div className="flex justify-center items-center mt-20">
      <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm">
        <h1 className="text-center text-3xl font-serif font-bold mb-9">
          Choose Your Payment Method
        </h1>

        <div>
          <div className="flex gap-3">
            {options.map((methods, i) => {
             
              return (
                <div
                  key={i}
                  onClick={() =>{
                     setPayment(methods.method.toLowerCase())
                     
                    }}
                  className={`border-2 ${ payment === methods.method.toLowerCase() ? 'border-purple-900 bg-[#80808071]' : "" } rounded-2xl p-2 flex flex-col gap-2 text-center w-50`}
                >
                    <div className="flex justify-center items-center">

                        {methods.icon}
                  
                    </div>
                  <p className="text-3 font-bold">{methods.method}</p>
                </div>
              );
            })}
          </div>

          {payment === options[0].method.toLowerCase() && (
             <CardDetails showError={showError} cardDetails={cardDetails} setCardDetails={setCardDetails} /> 
          )}
          {payment === options[1].method.toLowerCase() && (
             <WalletAddress/>
          )}
          {payment === options[2].method.toLowerCase() && (
              
          <Bank />
          )}


           <button onClick={()=> {
            
             handleSubmit()}
             
             } className="flex justify-center  gap-2 items-center  p-2 rounded-xl bg-purple-900 text-white w-full font-semibold mt-7">
                    Submit Payment Method <span className="mb-1 font-bold text-2xl"> →</span>
                </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentsMethod;
