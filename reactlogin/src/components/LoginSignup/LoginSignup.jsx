import React from "react";
import "./LoginSignup.css";
import password_icon from "../../assets/password.png";
import user_icon from "../../assets/person.png";
import email_icon from "../../assets/email.png";
const LoginSignup = () => {
    const[action, setaction] = React.useState('Sign up');
  return (
    <div className="containerr">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underlinne"></div>
      </div>
      <div className="inputs">
        <div className="input">
          <img src={user_icon} alt="" />
          <input type="text" placeholder="Name" />
        </div>
        <div className="input">
          <img src={email_icon} alt=""  />
          <input type="email" placeholder="Email id" />
        </div>
        <div className="input">
          <img src={password_icon} alt="" />
          <input type="password" placeholder="Password" />
        </div>
      </div>
      <div className="forgot-password"> Forgot Password ? <span>Click here</span></div>
      <div className="submit-coantaineer">
        <div className={action==='Login' ? "submit grey" : "submit"} onClick={()=> {setaction("Sign up")}}>Sign up</div>
        <div className={action==='Sign up' ? "submit grey" : "submit"} onClick={()=> {setaction("Login")} }>Login</div>
      </div>
    </div>
  );
};

export default LoginSignup;
