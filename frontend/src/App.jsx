import { useState } from 'react';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

function App() {

  const [showLogin, setShowLogin] = useState(true);

  const token = localStorage.getItem('token');

  // If logged in → show dashboard
  if (token) {
    return <Dashboard />;
  }

  // Otherwise → show login/register
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded shadow-md w-[400px]">

        {showLogin ? <Login /> : <Register />}

        <div className="mt-5 text-center">

          {showLogin ? (
            <p>
              Don’t have an account?

              <button
                onClick={() => setShowLogin(false)}
                className="text-blue-500 ml-2"
              >
                Register
              </button>
            </p>
          ) : (
            <p>
              Already have an account?

              <button
                onClick={() => setShowLogin(true)}
                className="text-blue-500 ml-2"
              >
                Login
              </button>
            </p>
          )}

        </div>

      </div>

    </div>
  );
}

export default App;