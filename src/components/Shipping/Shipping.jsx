import { useState } from "react";
import { _Sates } from "../states";
function ShippingForm({setPage, setDetails}) {

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        address1: '',
        address2: '',
        city: '',
        state: '',
        zipCode: '',
    })


    const [showError, setError] = useState(false)

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData((prev) => ({...prev, [name]: value}))
    }

    const handleSubmit = (e) => {
            e.preventDefault()

            if(!formData.zipCode || !formData.state || !formData.lastName || !formData.firstName || !formData.city || !formData.address2 || !formData.address1) return setError(true)
          
                setPage("payment")
        setDetails(prev => [...prev, formData])
            console.log(formData)
    }
    return ( 
        <div className="flex justify-center items-center mt-30">
          <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <h1 className="  text-center text-3xl font-serif font-bold mb-9">
            Shipping Address
            </h1>
          {showError ? <div className="text-center p-4">
            <p className="text-4xl text-[red] font-bold">Failed All Fields are required </p>
            <button onClick={() => setError(false)} className="flex justify-center  gap-2 items-center  p-2 rounded-xl bg-purple-900 text-white w-full font-semibold mt-7"> Retry Form</button>
          </div> :
           
            <div>
            <form onSubmit={handleSubmit}>
                <div className="flex flex-col gap-2">
                    <label htmlFor="Name" className="  font-semibold ">First Name</label>
                    <input 
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    type="text" 
                    placeholder="First Name" 
                    className="pl-3 border-1 border-[#0000001a] rounded-[6px] p-1 font-semibold text-4px" />
                </div>

                <div  className="flex flex-col gap-2">
                    <label htmlFor="Name" className="  font-semibold    " > Last Name</label>
                    <input 
                    type="text" 
                    name="lastName"
                    value={formData.lastName} 
                    onChange={handleChange}                   te
                    placeholder="last name" 
                    className="pl-3 border-1 border-[#0000001a] rounded-[6px] p-1 font-semibold text-4px" />
                </div>
                <div  className="flex flex-col gap-2">
                    <label htmlFor="Name" className="  font-semibold ">Address 1</label>
                    <input 
                    name="address1"
                    value={formData.address1}
                    onChange={handleChange}
                    type="text" 
                    placeholder="86,Ikpa road" 
                    className="pl-3 border-1 border-[#0000001a] rounded-[6px] p-1 font-semibold text-4px" />
                </div>

                <div  className="flex flex-col gap-2">
                    <label htmlFor="Name" className="  font-semibold ">Address 2</label>
                    <input 
                    name="address2"
                    value={formData.address2}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Mummy jay, Ikpa Road" 
                    className="pl-3 border-1 border-[#0000001a] rounded-[6px] p-1 font-semibold text-4px" />
                </div>

                <div  className="flex gap-6">
                    <div  className="flex flex-col gap-2">
                        <label htmlFor="City" className="  font-bold">City</label>
                        <input 
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        type="text" 
                        placeholder="City" 
                        className="border-2 border-[#0000001a] rounded-[6px] p-2 font-semibold text-7px"/>
                    </div>

                    <div  className="flex flex-col gap-2">
                        <label htmlFor="City" className="  font-bold">State</label>
                        <select name="state" onChange={handleChange} value={formData.state} id="" className="border-2 border-[#0000001a] rounded-[6px] p-2 font-semibold text-7px">
                    
                           {_Sates.map((state) => {
                            return <option key={state.id} value={state.name}>{state.name}</option>
                           })}
                            
                        </select>
                    </div>
                    <div  className="flex flex-col gap-2">
                        <label htmlFor="City" className="  font-bold">Zip Code</label>
                        <input 
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleChange}
                        type="text" 
                        placeholder="Zip code" 
                        className="border-2 border-[#0000001a] rounded-[6px] p-2 font-semibold text-7px"/>
                    </div>
                </div>
                <button className="flex justify-center  gap-2 items-center  p-2 rounded-xl bg-purple-900 text-white w-full font-semibold mt-7">
                    Submit Address <span className="mb-1 font-bold text-2xl"> →</span>
                </button>
            </form>
            </div>
                        }
            </div>
        </div>
     );
}

export default ShippingForm;