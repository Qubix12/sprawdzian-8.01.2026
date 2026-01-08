import react from "react";
import "./RecipeTitle.css";

const RecipeTitle = ({title, rating, review}) =>
{
    return(
        <>
        {rating > 3.5 ?
            <h1 className="over">{title}</h1>:
            <h1 className="under">{title}</h1> }
            <p className="recipie-rating"> Ocena: {rating}<br></br> recenzja: {review}</p>
        </>

            
    )
}
export default RecipeTitle