import { useState } from 'react';
import API from '../services/api';

function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {

    try {

      const res = await API.post('/auth/login', {
        email,
        password,
      });

      localStorage.setItem(
        'token',
        res.data.token
      );

      window.location.reload();

    } catch (error) {

      alert(
        error.response?.data?.message ||
        'Login failed'
      );

    }
  };

  return (
    <div>

      <h1 className="text-3xl font-bold mb-5 text-center">
        Login
      </h1>

      <input
        type="email"
        placeholder="Email"
        className="border p-3 w-full mb-4 rounded"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="border p-3 w-full mb-4 rounded"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={login}
        className="bg-blue-500 text-white w-full py-3 rounded"
      >
        Login
      </button>

    </div>
  );
}

export default Login;