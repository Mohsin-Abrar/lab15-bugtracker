import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import BugListPage from './pages/BugListPage';
import NewBugPage from './pages/NewBugPage';
import BugDetailsPage from './pages/BugDetailsPage';
import EditBugPage from './pages/EditBugPage';
import BoardPage from './pages/BoardPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="bugs" element={<BugListPage />} />
        <Route path="bugs/new" element={<NewBugPage />} />
        <Route path="bugs/:id" element={<BugDetailsPage />} />
        <Route path="bugs/:id/edit" element={<EditBugPage />} />
        <Route path="board" element={<BoardPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
