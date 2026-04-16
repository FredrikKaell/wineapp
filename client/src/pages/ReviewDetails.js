import { useParams, useNavigate } from 'react-router-dom';
import { Link } from "react-router";
import { useState, useEffect } from "react";
import '../styles/ReviewDetail.css'
import api from '../config/axios';

export const ReviewDetail = () => {

    const [data, setData] = useState([])
    const { id } = useParams()
    const navigate = useNavigate()
    useEffect(() => {
        api.get(`http://127.0.0.1:8000/review/${id}`)
            .then((response) => {
                setData(response.data)

            })
            .catch((error) => {
                console.error('Error fetching reviews:', error);
            })


    }, [])
    console.log(data)

    const handleDelete = async () => {
        try {
            await api.delete(`http://127.0.0.1:8000/review/${id}`);
            navigate("/reviews")
        }
        catch (err) {
            console.log(err);
        }

    }


    return (
        <div className='detail-container'>

            <h3>{data.wine_name}</h3>
            <span className='info-label'>Country: </span>
            <span>{data.country}</span>
            <span className='info-label'>Region:</span>
            <span>{data.region}</span>
            <span className='info-label'>Grapes: </span>
            {
                data.grape_names?.map((val, _) => <span key={_}>{val}</span>)
            }
            <span className='info-label'>Comment: <Link className='.emoji' to={`/edit/${id}`}>✏️</Link></span>
            <span>{data.comment} </span>
            <button onClick={handleDelete}>Delete
            </button>
        </div>
    )
}