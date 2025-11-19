"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";




export default function SignupPage() {

    const [user,setUser] = React.useState({
        email:"",
        password:"",
        username:""
    });

    const onSignup = async ()=>{

    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>SignUp</h1>
            <hr/>
            <label htmlFor="username">Username</label>
            <input type="text" id="username" value={user.username}
              placeholder="username"
              className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
              onChange={(e)=>setUser({...user,username:e.target.value})}/>
             
             
            <label htmlFor="email">Email</label>
            <input type="email" id="email" value={user.email}
              placeholder="email"
              className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
              onChange={(e)=>setUser({...user,email:e.target.value})}/>
             
            <label htmlFor="password">Password</label>
            <input type="password" id="password" value={user.password}
              placeholder="password"
              className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
              onChange={(e)=>setUser({...user,password:e.target.value})}/>
            
            <button onClick={onSignup} className="p-2 border border-gray-300 bg-black rounded-lg mb-4 focus:outline-none">
               <h1 className="text-white"> Signup </h1>
            </button>
            <Link href={'/login'}>Already have an account? Login</Link>
        </div>
    );
}