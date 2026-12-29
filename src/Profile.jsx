import { Link } from "react-router";

const Profile = () => {
    return (
        <div>
            <h1>Playing with React Router</h1>
            <h2>Profile Page</h2>  

            <p>Enter the profile's name in the URL after /profile to access that profile page (if it exists)</p>  
            <Link to="/">Home Page</Link>
        </div>
    )
}

export default Profile;