const Thurston = () => {
    return (
        <div>
            <h2>Thurston the Cat</h2>
            <p>We miss you Thurston</p>
            <iframe 
                width="560" height="315" 
                src="https://www.youtube.com/embed/SIq3yd2AdY4?si=I2_30ZEJyQFBl7Wr" 
                title="YouTube video player" frameborder="0" 
                allow="
                    accelerometer; autoplay; clipboard-write; encrypted-media; 
                    gyroscope; picture-in-picture; web-share
                " 
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
                style={{
                    display: "block",
                    marginBottom: "1rem"
                }}>
                
            </iframe>
        </div>
    )
}

export default Thurston;