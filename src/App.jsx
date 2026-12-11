import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import TopicCard from "./components/TopicCard.jsx";
import TopicForm from "./components/TopicForm.jsx";
import { topics as initialTopics } from "./data/topics.js";

const STORAGE_KEY = "react_playground_topics";

function App() {
  const creator = "Aqua";
  const currentYear = new Date().getFullYear();

  //fetch data that saved in localStoage ก่อน ถ้าไม่มีให้ใช้ initialTopics
  const [topics, setTopics] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialTopics;
  });

  //State เพิ่มเติมสำหรับงานฝั่ง API
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");



  // เเบบที่ 1 ทุกครั้งที่เคยเซพไว้ใน localStorage ก่อน ถ้าไม่มีให้ใช้ initialTopics
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
  }, [topics]);

  //เเบบที่ 2 รันเเค่ครั้งเดียวตอนเปิดหน้าเว็ปครั้งเเรก ([]) เพื่อดึงข้อมูลจาก API
  useEffect(() => {
    let isCancelled = false; //กันกรณี Component หลุดออกจากหน้าก่อน fetch เสร็จ

    async function loadStarterTopics() {
      //ถ้ามีข้อมูลใน localStorage อยุ่เเล้ว จะไม่ทับของที่ผู้ใช้ทำไว้
      if (localStorage.getItem(STORAGE_KEY)) return;

      setIsLoading(true);
      setError("");

      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=2"
        );
        if (!response.ok) {
          throw new Error("ดึงข้อมูลจาก API ไม่ได้");
        }

        const data = await response.json();
        if (isCancelled) return;


        //เเปลงรูปร่างข้อมู,จาก API ให้ตรงกับโครงสร้าง TopicCard ของเรา
        const mappedTopics = data.map((item) => ({
          id: item.id,
          title: item.title,
          summary: item.body,
          level: "API",
          isDone: false,
        }));

        setTopics(mappedTopics);
      } catch (err) {
        if (!isCancelled) {
          setError(err.message);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }
    loadStarterTopics();

    return () => {
      isCancelled = true;
    };
  }, []); // <--- สังเกต [] ว่างๆ: รันเเค่ตอน mount ครั้งเเรกเท่านั้น

  const completedCount = topics.filter((topic) => topic.isDone).length;

  function handleAddTopic({ title, summary }) {
    const newTopic = {
      id: Date.now(),
      title,
      summary,
      level: "Beginner",
      isDone: false,
    };
    setTopics([...topics, newTopic]);
  }


  function handleToggleDone(targetId) {
    const updatedTopics = topics.map((topic) =>
      topic.id === targetId ? { ...topic, isDone: !topic.isDone } : topic
    );
    setTopics(updatedTopics);
  }

  function handleDeleteTopic(targetId) {
    setTopics(topics.filter((topic) => topic.id !== targetId));
  }


  return (
    <>
      <Header />
      <main>
        <h2>Add a New Topic</h2>
        <TopicForm onAddTopic={handleAddTopic} />

        <h2>
          React Core Concepts (Completed: {completedCount} / {topics.length})
        </h2>

        {isLoading && <p>Loading topics...</p>}
        {error && <p style={{ color: "salmon" }}>Error: {error}</p>}

        {topics.map((topic) => (
          <TopicCard
            key={topic.id}
            title={topic.title}
            summary={topic.summary}
            level={topic.level}
            isDone={topic.isDone}
            onToggleDone={() => handleToggleDone(topic.id)}
            onDelete={() => handleDeleteTopic(topic.id)}
          />
        ))}

      </main>

      <footer>
        <p>
          &copy; {currentYear} {creator}. All rights reserved.
        </p>
      </footer>
    </>
  );
}


export default App;