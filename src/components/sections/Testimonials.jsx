import Review from "./Review";
import users from "../../utils/mockDataUserReview.js"
import "./Testimonials.css"

const Testimonials = () => {
    // console.log(users);
    // const array = [1, 4, 9, 16];
    // const mapped = array.map((x) => x * 2);
    // console.log(mapped);
    return (
        <>
            <h1>Testimonials</h1>
            <div className="reviews-container">
                {users.map((user, index) => (
                    <Review key={index} 
                        image = {user.image}
                        full_name = {user.full_name} 
                        username = {user.username}
                        review={user.review} 
                    />
                ))}
            </div>
        </>
    )
}

export default Testimonials;