"use client";
import GeneralStats from "@/components/dashboard/general";
import LoanInvestorsRequest from "@/components/dashboard/investor";
import MobileHeader from "@/components/dashboard/mobileheader";
import ProductDashboard from "@/components/dashboard/product";


export default function DashboardClientPage() {
  return (
  <div className="h-full  ">
    <div className="flex h-[calc(100vh-71px)] overflow-hidden max-[900px]:hidden">

      <div className="w-3/5 p-4 flex flex-col justify-between gap-4 min-h-0">

    
        <div className=" bg-[#fff]  pt-3 px-6 pb-4 rounded-[2px] ">
          <GeneralStats />
        </div>


        <div className=" bg-white p-4 rounded-[1px] shadow flex-1 pt-3 px-6 overflow-auto">
          <LoanInvestorsRequest />
        </div>

      </div>


      <div className="w-2/5  p-4 ">
        <ProductDashboard />
      </div>
    </div>


    {/* MY MOBILE VIEW LOGIC */}

    <div className=" flex flex-col   w-full  min-[900px]:hidden">
      
      <MobileHeader/>

     

      <div className="w-[90%]  mx-auto ">
        <GeneralStats/>
      
        <LoanInvestorsRequest/>
    
        <ProductDashboard/>
      </div>
     

      

      

    </div>

  </div>

  );
}
