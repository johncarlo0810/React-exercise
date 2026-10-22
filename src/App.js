import logo from './logo.svg';
import './App.css';
import Button from './component/Button';
import Card from './component/ui/Card';
import Form from './component/ui/Form';
import Counter from './component/ui/Counter';
import List from './component/ui/List';

function App() {
  return (
  <>
  <h1>Hello React!</h1>
   <Button>Click me</Button>
   <Card
       name = "Carlo"
       description = "Welcome"
   />
   <Counter/>
   <Form/>
    <List/>
  </>
  );
}

export default App;
