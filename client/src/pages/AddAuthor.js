import { useNavigate } from "react-router";
import api from "../config/axios";


export const AddAuthor = () => {
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();

        const formData = new FormData(e.target)

        const payload = {
            author_name: formData.get('author')
        }

        api.post('http://127.0.0.1:8000/misc/add-author', payload)
            .then((response) => {
                console.log("Success:", response.data)
            })
            .catch((error) => {
                console.error("Error:", error)
            });

        navigate("/reviews")
    };

    return (
        <div className="form">
            <form onSubmit={handleSubmit}>
                <legend>Name*</legend>
                <input type="text" className="author" name="author" required></input>
                <button type="submit">Submit</button>
            </form>

        </div>
    )

}