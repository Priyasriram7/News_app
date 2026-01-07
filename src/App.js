import logo from './logo.svg';
import './App.css';
import TimerApp from './components/TimerApp';
import { useState } from 'react';
import News from './components/News';
function App() {
  const [category, setCategory] = useState('general');

  return (
    <div className="App">
      <h1>News App</h1>
      <div className="button-group">
        <button className={category === 'general' ? 'active' : ''}onClick={() => setCategory('general')}>General</button>
        <button className={category === 'sports' ? 'active' : ''}onClick={() => setCategory('sports')}>Sports</button>
         <button className={category === 'technology' ? 'active' : ''}onClick={() => setCategory('technology')}>Technology</button>
         <button className={category === 'business' ? 'active' : ''}onClick={() => setCategory('business')}>Business</button>
         <button className={category === 'entertainment' ? 'active' : ''}onClick={() => setCategory('entertainment')}>Entertainment</button>
    </div>
     
      <News category={category} /> 
     {/*<TimerApp />*/}
    </div>
  );
}

export default App;
