import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import NotFound from './pages/notFound';

function App() {
<<<<<<< feature/aboutPage
=======
  const [activeSection] = useState("home");
>>>>>>> feature/project
  return (
    <>
      <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
    </>    
  );
}

export default App;
