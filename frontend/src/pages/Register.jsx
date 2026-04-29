import { useState } from 'react';
import API from '../services/api';

function Register() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const register = async () => {

    try {

      await API.post('/auth/signup', {
        email,
        password,
      });

      alert('Registration successful');

    } catch (error) {

      alert(
        error.response?.data?.message ||
        'Registration failed'
      );

    }
  };

  return (
    <div >

      <h1 className="text-3xl font-bold mb-5 text-center">
        Register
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
        onClick={register}
        className="bg-green-500 text-white w-full py-3 rounded"
      >
        Register
      </button>

    </div>
  );
}

export default Register;