
import '@repo/ui/src/styles/index.css';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { Button, Card, CardHeader, CardTitle, CardContent } from '@repo/ui';

// Simple Dashboard Component (Placeholder)
const Dashboard = () => (
  <div className="min-h-screen bg-gray-50 p-8">
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Tempered Admin Panel
        </h1>
        <p className="text-gray-600">
          Built with React 19, Vite, and TypeScript
        </p>
      </div>

      <Card padding="lg">
        <CardHeader>
          <CardTitle>Welcome to Admin Dashboard</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 mb-4">
            This is your e-commerce admin panel. Start building your features using the shared component library.
          </p>
          <div className="flex gap-3">
            <Button variant="primary">Get Started</Button>
            <Button variant="outline">View Documentation</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card hover padding="md">
          <CardHeader>
            <CardTitle>Products</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 text-sm">Manage your product catalog</p>
          </CardContent>
        </Card>

        <Card hover padding="md">
          <CardHeader>
            <CardTitle>Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 text-sm">Track and manage orders</p>
          </CardContent>
        </Card>

        <Card hover padding="md">
          <CardHeader>
            <CardTitle>Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 text-sm">View customer information</p>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
