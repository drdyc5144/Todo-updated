import React, { useEffect, useState } from "react";
import { AllTodoStyle, LoadingBoxStyle } from "./AllTodoStyle";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Pop from "./Pop";
import { toast } from "react-toastify";

const AllTodo = () => {
  const [showPop, setShowPop] = useState(false);
  const [userData, setUserData] = useState(null);
  const BaseUrl = import.meta.env.VITE_BaseUrl;
  const userId = JSON.parse(localStorage.getItem(import.meta.env.VITE_USERID));
  const [loading, setLoading] = useState(false);
  const [todoData, setTodoData] = useState({
    title: "",
    content: "",
  });

  const token = JSON.parse(
    localStorage.getItem(import.meta.env.VITE_USERTOKEN)
  );

  const getUserData = async () => {
    try {
      const res = await axios.get(`${BaseUrl}/user/one/${userId}`);
      setUserData(res?.data?.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getUserData();
  }, []);

  const LoadingBox = () => {
    return <LoadingBoxStyle>Loading...</LoadingBoxStyle>;
  };

  const isVerified = () => {
    userData.isVerified
      ? setShowPop(true)
      : toast.error("please Verify your Email ");
  };

  const handleDelete = async (todoId) => {
    try {
      const res = await axios.patch(
        `${BaseUrl}/trash-content/${todoId}`,
        { isDeleted: true },
        {
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
          },
        }
      );
      const deletedArr = userData.todo.filter((dos) => dos._id !== todoId);
      setUserData((prev) => ({
        ...prev,
        todo: deletedArr,
      }));
      toast.success(res?.data?.message);
    } catch (err) {
      toast.error(err?.response?.data?.message);
    }
  };

  return (
    <AllTodoStyle>
      <section className="allTodoSection">
        <h2>All Tasks</h2>
        <div className="allTodos">
          {userData?.todo?.map((item, index) => (
            <div className="singleTodo" key={index}>
              <h3>Title {item.title}</h3>
              <p>{item.content}</p>
              <div>
                <button>Edit</button>
                <button onClick={() => handleDelete(item._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <article className="Addtask" onClick={isVerified}>
        +
      </article>

      {showPop ? (
        <Pop
          setLoading={setLoading}
          showPop={showPop}
          setShowPop={setShowPop}
          todoData={todoData}
          setTodoData={setTodoData}
        />
      ) : null}
      {loading ? <LoadingBox /> : null}
    </AllTodoStyle>
  );
};

export default AllTodo;
