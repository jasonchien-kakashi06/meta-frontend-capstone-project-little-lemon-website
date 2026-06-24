import "./review.css";
import Stars from "./Stars.jsx";

const Review = ({ image, full_name, username, review }) => {
    return (
        <>
            <article className="review-article">
                <Stars number={5} />
                <div className="review-user-profile">
                    <div className="image-container">
                        <img src={image} alt="profile of a user"/>
                    </div>
                    <div aria-label="Name and Username">
                        <p>{full_name}</p> 
                        <small>{username}</small>
                    </div>
                </div>

                
                <p aria-label="Review Description">{review}</p>
            </article>
        </>
    )
}

export default Review;