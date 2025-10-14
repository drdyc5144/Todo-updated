import { PopBoxs } from "./AllTodoStyle";
import Modal from "antd/es/modal/Modal";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Pop = ({ setLoading, showPop, setShowPop, todoData, setTodoData }) => {
  const nav = useNavigate();

  const BaseUrl = import.meta.env.VITE_BaseUrl;

  const handleInput = (e) => {
    const { name, value } = e.target;
    setTodoData((prev) => ({ ...prev, [name]: value }));
  };

  const token = JSON.parse(
    localStorage.getItem(import.meta.env.VITE_USERTOKEN)
  );

  const Logout = () => {
    localStorage.removeItem(import.meta.env.VITE_USERTOKEN);
    localStorage.removeItem(import.meta.env.VITE_USERID);
    nav("/");
    window.location.reload();
  };
  const CreateTodo = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${BaseUrl}/create-content`, todoData, {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
      });
      toast.success(res?.data?.message);
      setLoading(false);
      setShowPop(false);
      setTodoData({ title: "", content: "" });
    } catch (err) {
      setLoading(false);
      if (err?.response?.data?.message.includes("sign in")) {
        Logout();
      }
      toast.error("Some error occured");
    }
  };

  return (
    <Modal
      title="Add Task"
      centered
      open={showPop}
      onOk={CreateTodo}
      onCancel={() => setShowPop(false)}
    >
      <PopBoxs>
        <input
          type="text"
          name="title"
          placeholder="Enter Title"
          value={todoData.title}
          onChange={handleInput}
        />
        <textarea
          placeholder="Enter Todo"
          name="content"
          value={todoData.content}
          onChange={handleInput}
        />
      </PopBoxs>
    </Modal>
  );
};

export default Pop;
