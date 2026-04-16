import { useNavigate, useParams } from "react-router"
import api from "../config/axios";

export const EditComment = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    function handleUpdate(e) {
        e.preventDefault();

        const formData = new FormData(e.target);

        const payload = {
            comment: formData.get('comment')
        }

        api.patch(`http://127.0.0.1:8000/review/edit/${id}`,
            payload
        )
            .then((response) => {
                console.log('Success:', response.data);
            })
            .catch((error) => {
                console.log('Error:', error)
            });
        navigate(`/review/${id}`)
        console.log(payload)
    }

    return (
        <div className="form">
            <form onSubmit={handleUpdate}>
                <legend>Comment</legend>
                <textarea name="comment"></textarea>

                <button type="submit">Submit</button>
            </form>

        </div>
    )
}