import { BrowserRouter } from 'react-router-dom'
import './App.css'
import AppRouter from './Routes/routes.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
     <BrowserRouter>
      <AppRouter/>
     </BrowserRouter>
    </>
  )
}
export default App
