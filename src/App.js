
import { Route, Routes, Link } from 'react-router';
import Adder from './Adder.js';
import ExpenseUser from './ExpenseUser.js';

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
        <Link to="/">Home</Link> | <Link to="/user">User</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Adder />} />
        

        <Route path="/user" element={<ExpenseUser />} />
      </Routes>

    </div>
  );
}



export default App;