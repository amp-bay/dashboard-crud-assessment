import { getSession } from "@/server/users";
import SignInAuthClient from "./signin-auth-client";
import { redirect } from "next/navigation";

export default async function SignInPage() {
    const user=await getSession();
    if(user){
        redirect('/dashboard');
    }
  return <SignInAuthClient />;
}
