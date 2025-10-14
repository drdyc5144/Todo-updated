import React, { useEffect, useState } from "react";
import { DeleteTodos } from "./DeletedTodoStyle";
import axios from "axios";
import { toast } from "react-toastify";

const DeletedTodo = () => {
  const [deletedTodos, setDeletedTodos] = useState([]);
  const BaseUrl = import.meta.env.VITE_BaseUrl;
  const userId = JSON.parse(localStorage.getItem(import.meta.env.VITE_USERID));
  const token = JSON.parse(
    localStorage.getItem(import.meta.env.VITE_USERTOKEN)
  );

  const allDeletedTodos = async () => {
    try {
      const res = await axios.get(`${BaseUrl}/user/one/${userId}`, {
        headers: {
          authorization: `Bearer ${token}`,
        },
      });

      const allTodos = res?.data?.data?.todo;
      const allDeleted = allTodos.filter((item) => item.isDeleted === true);
      setDeletedTodos(allDeleted);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    allDeletedTodos();
  }, []);

  const parmentDelete = async (todoId) => {
    try {
      const res = await axios.delete(`${BaseUrl}/delete-content/${todoId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toast.success(res?.data?.message);
      const removeItems = deletedTodos.filter((item) => item._id !== todoId);
      setDeletedTodos(removeItems);
    } catch (err) {
      toast.error(err?.response?.data?.message);
    }
  };

  return (
    <DeleteTodos>
      <section className="alldeteledtodos">
        <h2>Deleted Tasks</h2>
        <article className="holder">
          {deletedTodos.length === 0 ? (
            <h4>No data yet</h4>
          ) : (
            deletedTodos.map((item, index) => (
              <div className="container" key={index}>
                <h3>Title {item.title}</h3>
                <p>{item.content}</p>

                <div className="btn">
                  <button onClick={() => parmentDelete(item._id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </article>
      </section>
    </DeleteTodos>
  );
};

export default DeletedTodo;
