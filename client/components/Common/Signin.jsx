import { SignIn } from '@clerk/clerk-react';
import React from 'react';

function Signin() {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #1B3C53, #D2C1B6)", // background
      }}
    >
      <div className="shadow-lg rounded-4 p-3 bg-white">
        <SignIn />
      </div>
    </div>
  );
}

export default Signin;
