import { GrapeList } from "../components/GrapeList"
import './style/CreateReview.css'
import api from "../config/axios";
import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';

export const CreateReview = () => {
    const [authors, setAuthors] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        api.get("http://127.0.0.1:8000/misc/all_authors")
            .then((response) => {
                setAuthors(response.data)

            })
            .catch((error) => {
                console.error('Error fetching reviews:', error);
            })


    }, [])
    console.log(authors)


    function handleSubmit(e) {
        e.preventDefault();

        const formData = new FormData(e.target)

        const payload = {
            author: formData.get('author'),
            country: formData.get('country'),
            region: formData.get('region'),
            wine_type: formData.get('wine-type'),
            wine_name: formData.get('wine-name'),
            rating: 1,
            grapes: formData.getAll('grape'),
            comment: formData.get('comment')
        }

        // console.log(payload)
        api.post('http://127.0.0.1:8000/review/create',
            payload
        )
            .then((response) => {
                console.log('Success:', response.data);
            })
            .catch((error) => {
                console.error('Error:', error);
            });
        navigate("/reviews")
    }


    return (
        <div className="form create-review">
            <form onSubmit={handleSubmit}>
                <span>Author*</span>
                <select name="author" id="author" required>
                    {
                        authors.map((val) => <option key={val.id} value={val.name}>{val.name}</option>)
                    }
                </select>

                <legend>Country*</legend>
                <select name="country" id="country" required>
                    <option value={"France"}>Frankrike</option>
                    <option value={"Italy"}>Italien</option>
                </select>

                <legend>Region*</legend>
                <select name="region" id="region">
                    <option value={"Alsace"}>Alsace</option>
                    <option value={"Bordeaux"}>Bordeaux</option>
                    <option value={"Bourgogne"}>Bourgogne</option>
                    <option value={"Champagne"}>Champagne</option>
                    <option value={"Korsika"}>Korsika</option>
                    <option value={"Loire"}>Loire</option>
                </select>

                <fieldset>
                    <legend>Wine type*</legend>
                    <label><input type="radio" id="red" name="wine-type" value="red" required />Red</label>
                    <label><input type="radio" id="white" name="wine-type" value="white" />White</label>
                    <label><input type="radio" id="rose" name="wine-type" value="rose" />Rose</label>
                    <label><input type="radio" id="sparkling" name="wine-type" value="sparkling" />Sparkling</label>
                </fieldset>
                <GrapeList />

                <legend>Name*</legend>
                <input type="text" className="wine-name" name="wine-name" required></input>


                <legend>Comment</legend>
                <textarea name="comment"></textarea>

                <button type="submit">Submit</button>
            </form>
        </div>
    )
}