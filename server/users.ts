"use server"

import { auth } from "@/lib/auth"; 

import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const signUpUser = async (email:string, name:string, password:string)=>{
    const response= await auth.api.signUpEmail({
        body:{
            email,
            name,
            password,
            callbackURL:`${process.env.NEXT_PUBLIC_BASE_URL}/dashboard`
        },
    })
    return response;

}

export const signInUser = async (email:string , password:string)=>{
    const response = await auth.api.signInEmail({
        body:{
            email,
            password,
            rememberMe: true,
            callbackURL:`${process.env.NEXT_PUBLIC_BASE_URL}/dashboard`

        }
    })
    return response ;
}

// confirm if this still works in the lastes version offf better-auth
export const signInSocial = async (provider:"github" | "google")=>{
    const {url} = await auth.api.signInSocial({
        body:{
            provider,
            callbackURL:`${process.env.NEXT_PUBLIC_BASE_URL}/dashboard`

        }
    })
    return url;
}

export const signOutUser = async ()=>{
    const response =await auth.api.signOut({

        headers: await headers(),
    });
    return response;
}


export const getSession =async()=>{
    const session = await auth.api.getSession({
        headers: await headers() 

    })
    return session?.user ||null;
}

