import { supabase } from "./supabase";
import { useState } from "react";
import { useEffect } from "react";
function App() {  
  const [tasks, setTasks] = useState([])
 //инпут поля кароче

  const [title, setTitle] = useState()
  const [text, setText] = useState()
  //стартовая подгрузка задач на сайт из БД
  useEffect(() => {
    async function loadData() {
      const { data } = await supabase.from("tasks").select("*");
      setTasks(data);
    }
    loadData();
  }, []);

async function handleSend() {
    //отправляем в БД задачу и сразу ее заби
    const { data } = await supabase
      .from("tasks")
      .insert({ title: title, text: text })
      .select()
      .single();
    //вывод свежей задачи на сайт
    setTasks((prev) => {
      return [...prev, data];
    });
  }
    async function handleDelete(taskId) {
    await supabase.from("tasks").delete().eq("id", taskId);
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  }
  //стартовая подгрузка задач на сайт из БД
  useEffect(() => {
    async function loadData() {
      const { data } = await supabase.from("tasks").select("*");
      setTasks(data);
    }
    loadData();
  }, []);


 
useEffect(()=>{}, [])
  return (
    <div>
      <ul>
        {tasks.map((item) => (
          <div>
            <p>{item.title}</p>
            <p>{item.text}</p>
            <button
              onClick={() => {
                handleDelete(item.id);
              }}
            >
              ❌
            </button>
          </div>
        ))}
      </ul>
      <input
        onChange={(event) => {
          setTitle(event.target.value);
        }}
      ></input>
      <input
        onChange={(event) => {
          setText(event.target.value);
        }}
      ></input>
      <button onClick={handleSend}>Отправить</button>
    </div>
  );
}
export default App;
//крестик для удаление
//выполнено черточка или цветом покажем
//дата выполнения