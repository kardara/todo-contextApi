import React from "react";
import { BiPlus, BiBasket, BiSun, BiMoon } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import { toast } from "react-toastify";
import { useHook } from "../hooks/useHook";
const TodoList = () => {
  const { dark, toggleTheme, todos, handleDelete, toggleChecked, addTodo } =
    useHook();
  function handleAddTodo(formData) {
    if (formData.get("todo").length == 0) {
      toast.warn("Please add something", {
        position: "top-center",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      return;
    }
    const todo = formData.get("todo");
    addTodo(todo);
    formData.set("todo", "");
  }

  return (
    <div className={`${dark && "bg-black text-white"} min-h-screen`}>
      <div className="flex justify-end p-5 ">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full cursor-pointer bg-gray-200 dark:bg-gray-700"
        >
          {!dark ? <BiSun size={24} /> : <BiMoon size={24} />}
        </button>
      </div>
      <div className="flex flex-col items-center justify-center ">
        <h1 className="text-9xl font-bold text-gray-100">todos</h1>
        <form action={handleAddTodo}>
          <input
            name="todo"
            type="text"
            placeholder="Add todo..."
            className="border border-gray-300 rounded-2xl p-2 w-96 h-12  placeholder:text-gray-800 "
          />
          <button
            type="submit"
            className="bg-[rgba(1,145,140,255)] cursor-pointer text-white rounded-full p-2 -ml-10"
          >
            <BiPlus size={15} />
          </button>
        </form>
        <ul className="flex flex-col justify-center items-center mt-5">
          {todos.map((todo, index) => (
            <li
              className="flex shadow-xl mb-2 cursor-pointer items-center border rounded-2xl border-gray-200  w-96 justify-between p-2"
              key={index}
            >
              <div>
                <input
                  checked={todo.checked}
                  onChange={() => toggleChecked(index)}
                  className="w-3 mr-2"
                  type="checkbox"
                />
                <span className={todo.checked ? "line-through" : ""}>
                  {todo.text}
                </span>
              </div>
              <button
                onClick={() => handleDelete(index)}
                className="bg-gray-300 rounded-full p-1 text-red-500 cursor-pointer"
              >
                <MdDelete size={20} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoList;
