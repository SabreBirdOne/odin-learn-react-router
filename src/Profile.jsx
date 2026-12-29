import { Link, useParams } from "react-router";
import Fish from "./Fish";
import Thurston from "./Thurston";

const Profile = () => {
    const { name } = useParams();
    
    return (
        <div>
            <h1>Playing with React Router: Profile Page</h1>
            {
                name.toLowerCase() === "fish" ? (<Fish />) :
                name.toLowerCase() === "thurston" ? (<Thurston />) :
                <p>Profile not found</p>
            }
            <Link to="/">Home Page</Link>
        </div>
    )
}

export default Profile;