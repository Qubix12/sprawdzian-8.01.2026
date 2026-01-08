import React from "react";
import "./IngredientList.css";

const DefaultMessage = "Brak składników";
const IngredientList = ({ingredient}) =>
{
    return(
        <div>
            {ingredient.lenght > 0 ? (
                <ul>
                    {ingredient.map((item, index,) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            ) : (<p>{DefaultMessage}</p>)
            }
        </div>
    )
}
export default IngredientList;