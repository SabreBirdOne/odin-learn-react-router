import { Link } from "react-router";

const App = () => {
  return (
    <div>
      <h1>Playing with React Router</h1>
      <h2>Home Page</h2>

      <p>Route me around</p>
      <Link to="/profile">Link to profile page</Link>
    </div>
  );
};

export default App;
