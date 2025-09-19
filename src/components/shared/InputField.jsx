const InputField = ({ type, placeholder, ...rest }) => (
  <input
    type={type}
    placeholder={placeholder}
    className="w-full border border-gray-300 rounded-lg px-4 py-2 
               focus:ring-2 focus:ring-blue-500 focus:outline-none"
    {...rest}
  />
);

export default InputField;
