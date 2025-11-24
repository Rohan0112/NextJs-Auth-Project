import {connect} from '@/dbConfig/dbConfig'
import User from "@/models/userModel"
import { NextRequest,NextResponse } from 'next/server'
// import bcryptjs from 'bcryptjs'
import { sendEmail } from '@/helpers/mailer'

connect()

export async function POST(request:NextRequest){
    try {
        
        //check if the user exists in db by matching the email
        const reqBody = await request.json()
        const {email} = reqBody

        const user = await User.findOne({email})
        console.log(user)

        if(!user){
            return NextResponse.json({error:"User does not exists"}
                ,{status:400}
            )
        }

        //send email if the user exists for reseting the password
        await sendEmail({email,emailType:"RESET",userId:user._id})

        return NextResponse.json({
            message:"Email sent successfully",
            success:true,
            user
        })

    } catch (error:any) {
        return NextResponse.json({error:error.message},{status:500})
    }
}