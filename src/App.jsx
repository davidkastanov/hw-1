import './App.css';

const nameText = "David";
const urlObj = {
  name: "Google", url: "https://www.google.com/"
}
const numOne = 1;
const numTwo = 2;
const colorsArr = ["Червоний", "Синій", "Зелений"];

const App = () => {
  return (
    <>
      <h1>{nameText}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img src="https://wunder2.com.ua/wp-content/uploads/2025/02/img_3762.jpg" alt="котік" />
      <a href={urlObj.url}>{urlObj.name}</a>
      <p>{numOne + numTwo}</p>
      <ul>
        {colorsArr.map(item => <li key={item}>{item}</li>)}
      </ul>
    </>
  );
}

export default App;