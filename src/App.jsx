import { Link } from "react-router";
import { useState } from "react";

const App = () => {
  const [inputVal, setInputVal] = useState("");

  const handleInputChange = (e) => {
    e.preventDefault();
    setInputVal(e.target.value)
  } 

  return (
    <div>
      <h1>Playing with React Router</h1>
      <h2>Home Page</h2>

      <p>Route me around</p>
      <p>Enter the profile's name in the URL after /profile to access that profile page (if it exists)</p>
      <p>Or enter the profile name in this input field below:</p>
      <input 
        type="text"
        value={inputVal}
        onChange={handleInputChange}
        style={{ display: "block" }}
      />
      <Link to={"/profile/" + inputVal}>Go to profile</Link>
    </div>
  );
};

export default App;
