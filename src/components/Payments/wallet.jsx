import {SiTether} from "react-icons/si"
import {SiBinance} from "react-icons/si"

function WalletAddress() {
    return ( 
        <div className="w-150 mt-10">

            <div className="flex flex-col">
            <p className="w-[100%]   rounded-2xl border border-[red] p-2 bg-[#e2e2648c]">
                <span className="text-2xl">⚠️</span> Send only the exact Asset over the specified Network to the Wallet Address shown below. Sending a different coin or using the wrong network will result in permanent loss of funds and your payment will not be credited.
            </p>


                <div className="flex gap-2 mt-4">
                    <div><SiTether color="#26A17B" size={50}/> </div>
                    <div className="flex flex-col">
                        <small className="font-semibold opacity-75">Asset</small>
                        <p className="tracking-wide font-bold" >USDT</p>
                        </div>
                </div>
                <div className="flex gap-2 mt-3">
                    <div><SiBinance color="#F3BA2F" size={50}/> </div>
                    <div className="flex flex-col">
                        <small className="font-semibold opacity-75">Network</small>
                        <p className="tracking-wide font-bold" >BSC(BEP20)</p>
                        </div>
                </div>


                <div className="mt-5">
                    <p className="font-semibold opacity-90">Deposit Address:</p>
                    <p className="font-mono text-xl p-2">0x191FA8eD7889178304730C88cac62555d3269521</p>
                </div>
            </div>

            
        </div>
     );
}

export default WalletAddress;