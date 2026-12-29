import { Link } from "react-router";

const Fish = () => {
    return (
        <div>
            <h2>F I S H</h2>
            <p>Did you know that the plural of "fish" is also "fish"?</p>
            <p>The individual is always a part of something whole.</p>
            <iframe 
                width="560" height="315" 
                src="https://www.youtube.com/embed/1goAp0XmhZQ?si=wdpIdSD-F11vam7I" 
                title="YouTube video player" frameborder="0" 
                allow="
                    accelerometer; autoplay; 
                    clipboard-write; 
                    encrypted-media; gyroscope; 
                    picture-in-picture; web-share
                " 
                referrerpolicy="strict-origin-when-cross-origin" 
                allowfullscreen
                style={{
                    display: "block",
                    marginBottom: "1rem"
                }}
            >
            </iframe>
        </div>
    )
}

export default Fish;