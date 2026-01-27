import React from "react";

const Register = ({ isNewUser }: { isNewUser: boolean }) => {
  return (
    <div
      className={` w-full absolute inset-0 transition-all duration-300 ease-in-out  ${!isNewUser ?  ' opacity-100 translate-x-0' : "opacity-0 translate-x-[30px]  " }`}
    >
      Register
    </div>
  );
};

export default Register;
