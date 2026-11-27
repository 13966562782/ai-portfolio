import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DemoPage from './pages/DemoPage';
import NotFound from './pages/NotFound';

export default function App() {
  return <Routes><Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="demos/:projectId" element={<DemoPage />} />
    <Route path="*" element={<NotFound />} />
  </Route></Routes>;
}
