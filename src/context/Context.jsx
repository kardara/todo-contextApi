import React, { useState } from "react";
import { ThemeContext } from "./context";

const Context = ({ children }) => {
  const [dark, setDark] = useState(false);
  const [todos, setTodos] = useState([]);
  const handleDelete = (index) => {
    setTodos((prev) => prev.filter((_, i) => i !== index));
  };
  const toggleTheme = () => setDark((prev) => !prev);
  const toggleChecked = (index) => {
    setTodos((prev) =>
      prev.map((todo, i) =>
        i === index ? { ...todo, checked: !todo.checked } : todo
      )
    );
  };
  const addTodo = (text) => {
    setTodos((prev) => [...prev, { text, checked: false }]);
  };
  return (
    <ThemeContext.Provider
      value={{
        dark,
        toggleTheme,
        todos,
        handleDelete,
        toggleChecked,
        addTodo,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export default Context;
