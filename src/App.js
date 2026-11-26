import logo from './logo.svg';
import './App.css';
import Counter from './components/Counter';
import Human from './components/Human';
import Modal from './components/Modal';

function App()
{
  return (
      <div className="App">
          <Counter />
          <Human />
          <Modal/>
    </div>
  );
}

export default App;
