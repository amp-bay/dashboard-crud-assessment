import SignUpAuthClient from "./signup-auth-client";
import { getSession } from "@/server/users";
import { redirect } from "next/navigation";

export default async  function SignUpPage() {

    const user= await getSession();
    if (user) {
    redirect('/dashboard');}
    return( 
    <div>
        <SignUpAuthClient/>
    </div>)
}