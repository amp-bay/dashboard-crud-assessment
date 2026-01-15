import { redirect } from "next/navigation";
import { getSession } from "@/server/users";

import Sidebar from "@/components/dashboard/sidebar";
import Header from "@/components/dashboard/header";
import Navbar from "@/components/dashboard/navbar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSession();

  if (!user) redirect("/sign-in");

  return (
    <div className=" flex max-[900px]:flex-col h-screen  bg-gray-50 ">
      
      <div className="max-[900px]:hidden">
        <Sidebar />
      </div>
      <div className=" sticky overflow-hidden min-[900px]:hidden w-full">
        <Navbar/>
      </div>
        


      <div className="w-[90%] max-[900px]:w-full   flex flex-1 flex-col  overflow-hidden mr-5  ">

        <div className="max-[900px]:hidden ">

          <Header  user ={user }/>
        </div>
        

        <main className="flex-1 max-[900px]:bg-[#FAFAFA] overflow-y-auto  ">
          {children}
        </main>
      </div>
    </div>
  );
}
