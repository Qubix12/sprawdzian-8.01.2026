const DefaultMessage = "Brak sposobu wykonania";
const StepList = ({steps}) =>
{
    return(
        <div>
            {steps.lenght > 0 ? (
                <ul>
                    {steps.map((item, index,) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            ) : (<p>{DefaultMessage}</p>)
            }
        </div>
    )
}
export default StepList;