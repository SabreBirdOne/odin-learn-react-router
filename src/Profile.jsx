import { Link, useParams } from "react-router";
import Fish from "./Fish";

const Profile = () => {
    const { name } = useParams();
    
    return (
        <div>
            <h1>Playing with React Router: Profile Page</h1>
            {
                name.toLowerCase() === "fish" ? (<Fish />) 
                : <p>Profile doesn't exist</p>
            }
            <Link to="/">Home Page</Link>
        </div>
    )
}

export default Profile;