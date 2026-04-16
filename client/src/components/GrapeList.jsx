import './style/GrapeList.css'

export const GrapeList = () => {
    return (
        <fieldset className='cap'>
            <legend>Grapes</legend>
            {[...Array(120)].map((_, i) => (
                <label key={i}><input type="checkbox" name='grape' value={i} />
                    {i}</label>
            ))

            }
        </fieldset>
    )
}