"use client"

import axios from "axios";
// import Link from "next/link";
import React , {useEffect,useState} from "react";

export default function ForgotPassword(){
    const [user,setUser] = useState({email:""})
    const [alert,setAlert] = useState("")
    const [error,setError] = useState(false)

    const handleSubmit = async () => {
        try {
           const response = await axios.post("/api/users/emailcheck",user) 
           console.log(response.data)
           setAlert("Mail sent successfully")
        } catch (error) {
            setError(true)
            console.log("Email failed to send",error)
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Enter Email</h1>
            <div>
                <h2>Email</h2>
                <input 
                    className="p-2 border bg-amber-50 text-black border-gray-300 rounded-lg
                    mb-4 focus:outline-none focus:border-gray-600"
                    id="email"
                    type="text"
                    onChange={(e)=>setUser({...user,email:e.target.value})}
                    placeholder="email"
                />
            </div>
            <button type="submit" 
                className="p-2 border bg-blue-400 text-white mb-4 rounded-lg"
                onClick={handleSubmit}>Submit</button>
            <h2>{alert===""?"Click Submit Button to send mail":alert}</h2>
        </div>
    )
}