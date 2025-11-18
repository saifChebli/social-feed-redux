import React from "react";
import { useDispatch } from "react-redux";
import { setCategory } from "../redux/filters/filterActions";

const Sidebar = () => {
  const dispatch = useDispatch();

  return (
    <aside className="w-1/5 bg-gray-50 p-4 shadow hidden md:block">
      <h2 className="font-semibold text-gray-700 mb-4">Categories</h2>
      <ul className="text-gray-600 space-y-4">
        <li
          onClick={() => dispatch(setCategory("All"))}
          className="p-2 hover:bg-blue-500 hover:text-white rounded-md cursor-pointer"
        >
          All Posts
        </li>
        <li
          onClick={() => dispatch(setCategory("Lifestyle"))}
          className="p-2 hover:bg-blue-500 hover:text-white rounded-md cursor-pointer"
        >
          Lifestyle
        </li>
        <li
          onClick={() => dispatch(setCategory("Sports"))}
          className="p-2 hover:bg-blue-500 hover:text-white rounded-md cursor-pointer"
        >
          Sports
        </li>
        <li
          onClick={() => dispatch(setCategory("Technology"))}
          className="p-2 hover:bg-blue-500 hover:text-white rounded-md cursor-pointer"
        >
          Technology
        </li>
        <li
          onClick={() => dispatch(setCategory("Entertainment"))}
          className="p-2 hover:bg-blue-500 hover:text-white rounded-md cursor-pointer"
        >
          Entertainment
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
