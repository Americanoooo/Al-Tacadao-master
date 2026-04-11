import { Route, Routes } from 'react-router-dom';
import AlTacadao from './AlTacadao';
import Produto from './Produto';

function App() {
  return (
    <Routes>
      <Route path="/" element={<AlTacadao />} />
      <Route path="/produto/:id" element={<Produto />} />
    </Routes>
  );
}

export default App;
