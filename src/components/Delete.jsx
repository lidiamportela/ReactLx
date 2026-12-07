import { useState } from "react";
import "./Delete.css";

export default function Delete() {
  const [showAlert, setShowAlert] = useState(false);

  return (
    <div>
      {showAlert && (
        <div data-testid="alert" id="alert" onClick={() => setShowAlert(false)}>
          <h2>Are you sure?</h2>
          <p>These changes can't be reverted!</p>
          <button onClick={() => setShowAlert(false)} >Proceed</button>
        </div>
      )}
      <button onClick={() => setShowAlert(true)} className="btn btn-danger">Delete</button>
    </div>
  );
}