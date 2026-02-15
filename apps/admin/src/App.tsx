import '@repo/ui/src/styles/index.css';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { Media } from './pages/Media';
import { MediaFiles } from './pages/MediaFiles';
import { Brands } from './pages/Brands';
import { Categories } from './pages/Categories';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminLayout } from './components/AdminLayout';
import { Button, Card, CardHeader, CardTitle, CardContent } from '@repo/ui';

// Dashboard Component
const Dashboard = () => (
  <div className="p-8">
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600">
          Welcome to the Tempered Admin Panel
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card padding="lg">
          <CardHeader>
            <CardTitle>Total Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">1,234</p>
            <p className="text-sm text-green-600 mt-1">+12% from last month</p>
          </CardContent>
        </Card>

        <Card padding="lg">
          <CardHeader>
            <CardTitle>Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">$45,678</p>
            <p className="text-sm text-green-600 mt-1">+8% from last month</p>
          </CardContent>
        </Card>

        <Card padding="lg">
          <CardHeader>
            <CardTitle>Products</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">567</p>
            <p className="text-sm text-gray-600 mt-1">Active listings</p>
          </CardContent>
        </Card>

        <Card padding="lg">
          <CardHeader>
            <CardTitle>Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">8,901</p>
            <p className="text-sm text-green-600 mt-1">+23% from last month</p>
          </CardContent>
        </Card>
      </div>

      <Card padding="lg">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Button variant="primary">Add Product</Button>
            <Button variant="outline">View Orders</Button>
            <Button variant="outline">Export Data</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);

// Placeholder Pages
const Products = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Products</h1>
    <Card padding="lg">
      <CardContent>
        <p className="text-gray-600">Product management coming soon...</p>
      </CardContent>
    </Card>
  </div>
);

const Orders = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Orders</h1>
    <Card padding="lg">
      <CardContent>
        <p className="text-gray-600">Order management coming soon...</p>
      </CardContent>
    </Card>
  </div>
);

const Customers = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Customers</h1>
    <Card padding="lg">
      <CardContent>
        <p className="text-gray-600">Customer management coming soon...</p>
      </CardContent>
    </Card>
  </div>
);

const Analytics = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Analytics</h1>
    <Card padding="lg">
      <CardContent>
        <p className="text-gray-600">Analytics dashboard coming soon...</p>
      </CardContent>
    </Card>
  </div>
);

const Settings = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Settings</h1>
    <Card padding="lg">
      <CardContent>
        <p className="text-gray-600">Settings panel coming soon...</p>
      </CardContent>
    </Card>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Protected Routes with Sidebar */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Products />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Orders />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/customers"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Customers />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/media"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Media />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/media-files"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <MediaFiles />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/brands"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Brands />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/categories"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Categories />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Analytics />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Settings />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route path="/" element={<Navigate to="/media" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
