import { useState } from "react";
import ButtonComponent from "../ButtonComponent";
import "./Auth.css";


export default function Login() {

  const [isActive, setIsActive] = useState(false);

  function handleClick(message){
    alert(`Hello ${message}`);
    setIsActive(true);
  }

  return (
    <div className="login-form">
      <h2 className="mb-4">Login</h2>
      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" />        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" />
        </div>
      </div>

      <p className="form-actions">
        <ButtonComponent
          isActive={isActive}
          functionForClick={() => handleClick('Lidia')}
        >
          Login
        </ButtonComponent>
      </p>
    </div>
  );
}
