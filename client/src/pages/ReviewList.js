import { useState, useEffect } from "react";
import ReviewCard from "../components/ReviewCard";
import './style/ReviewList.css'
import api from "../config/axios";


export const ReviewList = () => {
    const [data, setData] = useState([])
    useEffect(() => {
        api.get("http://127.0.0.1:8000/review/all")
            .then((response) => {
                setData(response.data)

            })
            .catch((error) => {
                console.error('Error fetching reviews:', error);
            })


    }, [])
    console.log(data)
    return (
        <div className="review-list">
            {/* <select name="author" id="author" defaultValue={"All"}>
                <option value={"All"}>All</option>
                <option value={"Hedda"}>Hedda</option>
                <option value={"Fredrik"}>Fredrik</option>
            </select> */}
            {data.map((review) => (
                <ReviewCard key={review.id} data={review} />
            ))}
        </div>
    )
}
