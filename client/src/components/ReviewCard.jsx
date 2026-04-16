import { Link } from "react-router";
import '../styles/ReviewCard.css'

function ReviewCard({ data }) {
    return (
        <Link to={`/review/${data.id}`} className="review-card">
            <span>{data.wine_name}</span>
            <span className="review-region">{data.region}, {data.country}</span>
            <span className="review-author">By {data.author_name}</span>
        </Link>
    )
}

export default ReviewCard;