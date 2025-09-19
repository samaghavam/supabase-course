import TaskForm from "./TaskForm";

function TaskManager() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-6">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          ✅ Task Manager
        </h2>
        <TaskForm />
        <ul className="space-y-6">
          task items
        </ul>
      </div>
     
    </div>
  );
}

export default TaskManager;
