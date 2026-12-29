import { Link, useParams } from "react-router";
import Fish from "./Fish";

const Profile = () => {
    const { name } = useParams();
    
    return (
        <div>
            <h1>Playing with React Router</h1>
            <h2>Profile Page</h2>  

            <p>Enter the profile's name in the URL after /profile to access that profile page (if it exists)</p>  
            <p>The profile here:</p>
            {
                name.toLowerCase() === "fish" ? (<Fish />) 
                : null
            }
            <Link to="/">Home Page</Link>
        </div>
    )
}

export default Profile;