
import './App.css'
import User from './User';

const usersPromise = fetch('http://localhost:3000/users').then(res =>res.json());
  

function App() {

  return (
    <>
      <User usersPromise={usersPromise}></User>
      
    </>
  )
}

export default App


