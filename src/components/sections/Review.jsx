
const Review = ({ image, full_name, username, review }) => {
    return (
        <>
            <article>
                <div className="imgContainer">
                    <img src={image} alt="profile of a user"/>
                </div>
                <div aria-label="Name and Username">
                    <p>{full_name}</p> 
                    <small>Username: {username}</small>
                </div>
                <span>Star Rating: start star start star star</span>
                <p aria-label="Review Description">{review}</p>
            </article>
        </>
    )
}

export default Review;