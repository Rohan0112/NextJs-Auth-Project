"use client";

import Link from "next/link"
import React,{useEffect} from "react"
import {useRouter} from "next/navigation"
import axios from "axios"
import { NextResponse } from "next/server"

export default function ResetPassword(){

    const [password,setNewPassword] = React.useState("")
    const [confirmPassword,setConfirmPassword]= React.useState("")
    const [buttonDisabled,setButtonDisabled] = React.useState(false)
    const [token,setToken] = React.useState("")

    const handleSubmit= async () => {
        try {
            const response = await axios.post('/api/users/forgotpassword',{token,password})
            console.log("Password Reset Successfully",response.data)
        } catch (error:any) {
            return NextResponse.json({error:error.message},{status:400})
        }
    }

    useEffect(()=>{
            if(password.length>0 && confirmPassword.length>0 && password===confirmPassword){
                setButtonDisabled(false)
            }
            else{
                setButtonDisabled(true)
            }
        },[password,confirmPassword])

    useEffect(()=>{
            const urlToken= window.location.search.split("=")[1];
            setToken(urlToken)
        },[])

    return(
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Reset Password</h1>
            <label htmlFor="password">New Password</label>
            <input 
                className="p-2 border bg-amber-50 text-black border-gray-300 rounded-lg
                mb-4 focus:outline-none focus:border-gray-600"
                id="newpassword"
                type="text"
                onChange={(e)=>setNewPassword(e.target.value)}
                placeholder="newpassword"
            />
            <label htmlFor="password">Confirm Password</label>
            <input 
                className="p-2 border bg-amber-50 text-black border-gray-300 rounded-lg
                mb-4 focus:outline-none focus:border-gray-600"
                id="confirmpassword"
                type="text"
                onChange={(e)=>setConfirmPassword(e.target.value)}
                placeholder="confirmpassword"
            />
            <button onClick={handleSubmit} className="p-2 border-gray-300
            rounded-lg mb-4 focus:outline-none
             focus:border-gray-600">{buttonDisabled?"Fill above info":"Reset"}</button>
        </div>
    )
}