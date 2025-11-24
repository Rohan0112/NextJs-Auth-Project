"use client"
import axios from "axios"
import React, {useState} from 'react'
import Link from "next/link"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"

export default function ProfilePage(){
    const router=useRouter()
    const [data,setData] = useState("")
    const logout = async () => {
        try {
            await axios.get("/api/users/logout")
            toast.success("Logout Successfull")
            router.push('/login')

        } catch (error:any) {
            console.log(error.message)
            toast.error(error.message)
        }
    }

    const getUserDetails = async () => {
        const res = await axios.get('/api/users/me')
        console.log(res.data)
        setData(res.data.data._id)
    }

    return (
        <div className="flex flex-col 
        items-center justify-center min-h-screen py-2">
            <h1>Profile</h1>
            <hr />
            <p>Profile Page</p>
            <h2 className="p-2 rounded-lg text-black font-bold bg-green-600">{data === "" ? "Nothing" : <Link 
            href={`/profile/${data}`}>{data}</Link>}</h2>
            <hr/>
            <button 
            onClick={logout}
            className="bg-blue-300 mt-2 hover:bg-blue-400
            text-black font-bold py-2 px-4 rounded-lg">
                Logout
            </button>

            <button 
            onClick={getUserDetails}
            className="bg-purple-300 mt-2 hover:bg-purple-400
            text-black font-bold py-2 px-4 rounded-lg">
                User
            </button>
        </div>
    )
}