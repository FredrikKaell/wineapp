import { useParams } from 'react-router-dom'
import '../styles/ReviewPage.css'

export const ReviewPage = () => {
    const { id } = useParams()
    console.log(id)

    return (
        <div className='review-container'>
            <div>Hello</div>
            Hello {id}
        </div>
    )
}