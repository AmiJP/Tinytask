import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ProtectedRoute } from "./pages/ProtectedRoute";
import AddTask from "./pages/AddTask";
import EditTask from "./pages/EditTask";
import PublicTaskList from "./pages/PublickTaskList";

const queryClient = new QueryClient();


function App() {
  return (
    <div>
      <QueryClientProvider client={queryClient}>
        <Navbar />
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route path= "/create" element= {
              <ProtectedRoute>
                <AddTask />
              </ProtectedRoute>
            } />
            <Route path="/edit/:id" element= {
              <ProtectedRoute>
                <EditTask />
              </ProtectedRoute>
            } />
            <Route path="/:token" element={
                <PublicTaskList />
            } />
          </Routes>
        </div>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </div>
  );
}

export default App;
