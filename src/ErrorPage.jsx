import { Link } from "react-router";

const ErrorPage = () => {
    return (
        <div>
            <h2>Error: resource not found</h2>
            <Link to="/">Home Page</Link>
        </div>
        
    )
}

export default ErrorPage;