import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Form from "./components/Form";

function App() {
  return (
    <div className="App">
      <div className="auth-wrapper">
        <div className="auth-inner">
          <h1>shorturl</h1>
          <Form />
        </div>
      </div>
    </div>
  );
}

export default App;
