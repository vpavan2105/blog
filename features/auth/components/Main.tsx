"use client"
import { useState } from "react"
import Login from "./Login";
import Register from "./Register";

const Main = () => {
    const [isNewUser,setIsNewUser] = useState<boolean>(false);
    const onToggleForm = () => {
        setIsNewUser(prev => !prev);
    }
  return (
    <section className="flex items-center justify-center bg-blue-300 h-screen w-full">
        <div className="bg-[#fff] shadow rounded-md p-4 text-blue-500 ">
            <h1>Welcome {isNewUser && 'Back!'}</h1>
            <div className="relative w-full  p-2">
                <Login isNewUser={isNewUser}/>
                <Register isNewUser={isNewUser}/>
            </div>
            <button type="button" className="underline text-blue-700 font-semibold cursor-pointer" onClick={onToggleForm}>{isNewUser ?  'Registered! Please login' : 'New User! Register' }</button>
        </div>
    </section>
  )
}

export default Main