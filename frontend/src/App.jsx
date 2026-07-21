import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import useAuth from './hooks/useAuth';

function App() {
  const { user, loading } = useAuth();

  console.log(user);
  console.log(loading);
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
