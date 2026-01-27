import React from "react";

const Login = ({ isNewUser }: { isNewUser: boolean }) => {
  return (
    <div
      className={`absolute inset-0 w-full transition-all duration-300 ease-in-out ${isNewUser ?   ' opacity-100 translate-x-0' : "opacity-0 translate-x-[30px] " }`}
    >
      Login
    </div>
  );
};

export default Login;
