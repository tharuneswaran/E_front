import './App.css';
import Order from './Order.js';
import { Route, Routes, Link } from 'react-router';
import Adder from './Adder.js';
import UserPage from './Page User.js';
function App() {
  //   const [data, setData] = useState([]);
  // useEffect(() => {
  //     axios.get('https://jsonplaceholder.typicode.com/users')
  //         .then((res) => {
  //             setData(res.data);
  //         })
  // }, []);




  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/order">Order</Link> | <Link to="/user">User</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Adder />} />
        <Route path="/order" element={<Order />} />

        <Route path="/user" element={<UserPage />} />
      </Routes>

    </div>
  );
}



export default App;