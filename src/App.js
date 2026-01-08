import logo from './logo.svg';
import './App.css';
import IngredientList from './IngredientList';
import RecipeTitle from './RecipeTitle';
import StepList from './StepsList';

const Recipie = {
  title: "sałatka z kurczakiem",
  rating:5,
  reviev: "Bardzo dobre",
  ingredient: ['sałata', 'kurczak', 'pomidory','papryka'],
  steps: ['Usmaż kurczaka', 'pokrój warzywa', 'wrzuć wszystko do miski']
}

function App() {
  return (
    <div className='Container'>
      <img src={logo}className='App-logo'></img>
      <div className='App'>
        <RecipeTitle title={Recipie.title} rating={Recipie.rating} reviev={Recipie.reviev}></RecipeTitle>
        <p>Składniki:</p>
        <IngredientList ingredient={Recipie.ingredient}></IngredientList>
        <p>Sposób Wykonania:</p>
        <StepList steps={Recipie.steps}></StepList>
      </div>
      
     </div>
  );
}

export default App;
