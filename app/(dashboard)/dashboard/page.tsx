import DashboardClientPage from "./dashbord-client";

export default function DashboardPage(){
  return <div>
    <DashboardClientPage/>
  </div>
}

// import { getSession } from '@/server/users';
// import { redirect } from 'next/navigation';

// export default async function DashboardLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const user = await getSession();

  
//   if (!user) {
//     redirect('/sign-in');
//   }

//   return <>{children}</>;
// }