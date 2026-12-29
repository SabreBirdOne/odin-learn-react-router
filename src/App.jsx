import { Link } from "react-router";

const App = () => {
  return (
    <div>
      <h1>Playing with React Router</h1>
      <h2>Home Page</h2>

      <p>Route me around</p>
      <p>Enter the profile's name in the URL after /profile to access that profile page (if it exists)</p>
      <Link to="/profile/">Link to profile page</Link>
    </div>
  );
};

export default App;
