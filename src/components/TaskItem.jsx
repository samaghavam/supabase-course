import InputField from "./shared/InputField";

function TaskItem() {
  return (
    <li className="border border-gray-200 rounded-2xl p-5 shadow-md bg-gradient-to-r from-white to-indigo-50 hover:shadow-lg transition">
      <h3 className="text-xl font-semibold text-indigo-700">task Title</h3>
      <p className="text-gray-700 mt-1">Task description</p>

      <div className="mt-4 space-y-2">
        <InputField placeholder="Edit description" type="text" />
        <div className="flex flex-wrap gap-3 mt-1">
          <button className="flex-1 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition">
            ✏️ Edit
          </button>
          <button className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
            🗑️ Delete
          </button>
        </div>
      </div>
    </li>
  );
}

export default TaskItem;
