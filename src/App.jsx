import './App.css';
import Cutekitty from './assets/cutekitty.jpg';

function App() {

  const yourName = "August";

  const currentYear = 2026;
  
  const Favcolor = "black";

  return (

    <div>

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>
      <p>My favorite color is {Favcolor}.</p>

      <p>some things im excited to do are:</p>
      <ul>
        <li>Learn more about React</li>
        <li>Build cool projects</li>
        <li>Contribute to open source</li>
      </ul>
      <img src={Cutekitty} alt="Cute Kitty" height="300" width="300"/>

      <p>This is my first React component!</p>
    </div>

  );

}


export default App;