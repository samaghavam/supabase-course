import InputField from "./shared/InputField";

function TaskForm() {
  return (
    <form className="mb-8 space-y-4 bg-gray-50 p-4 rounded-xl shadow-inner">
      <InputField placeholder="Title" label="Task Title" type="text" />
      <InputField
        placeholder="description"
        label="Task Description"
        type="text"
      />
      <button
        type="submit"
        className="w-full bg-indigo-600 text-white font-semibold rounded-lg px-4 py-2 hover:bg-indigo-700 transition"
      >
        ➕ Add Task
      </button>
    </form>
  );
}

export default TaskForm;
