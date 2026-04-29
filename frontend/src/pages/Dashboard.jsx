import { useEffect, useState } from 'react';
import API from '../services/api';

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  const fetchTasks = async () => {

    try {

      const res = await API.get('/tasks');

      setTasks(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {

    if (!title) return;

    await API.post('/tasks', {
      title,
    });

    setTitle('');

    fetchTasks();
  };

  const toggleTask = async (id) => {

    await API.put(`/tasks/${id}`);

    fetchTasks();
  };

  const deleteTask = async (id) => {

    await API.delete(`/tasks/${id}`);

    fetchTasks();
  };

  const logout = () => {

    localStorage.removeItem('token');

    window.location.reload();
  };

  return (

    <div className="min-h-screen bg-gray-100 flex justify-center p-10">

      <div className="bg-white w-full max-w-2xl p-8 rounded shadow-md">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-3xl font-bold">
            Task Dashboard
          </h1>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>

        </div>

        <div className="flex gap-3 mb-6">

          <input
            type="text"
            placeholder="Enter task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-3 rounded w-full"
          />

          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-5 rounded"
          >
            Add
          </button>

        </div>

        <div className="space-y-4">

          {tasks.length === 0 ? (
            <p className="text-gray-500 text-center">
              No tasks available
            </p>
          ) : (
            tasks.map((task) => (

              <div
                key={task.id}
                className="border p-4 rounded flex justify-between items-center"
              >

                <div>

                  <h2 className="font-semibold text-lg">
                    {task.title}
                  </h2>

                  <p
                    className={
                      task.status === 'Completed'
                        ? 'text-green-600'
                        : 'text-yellow-600'
                    }
                  >
                    {task.status}
                  </p>

                </div>

                <div className="flex gap-2">

                  <button
                    onClick={() => toggleTask(task.id)}
                    className="bg-yellow-500 text-white px-3 py-2 rounded"
                  >
                    Toggle
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="bg-red-500 text-white px-3 py-2 rounded"
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))
          )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;