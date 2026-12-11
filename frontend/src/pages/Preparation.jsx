
import { Brain, Code, MessageCircle, BookOpen } from "lucide-react";
import Navbar from "../components/Navbar";

const topics = [
  {
    title: "Aptitude Practice",
    description: "Practice numerical, logical and verbal reasoning.",
    icon: Brain,
  },
  {
    title: "Technical Interview",
    description: "Prepare programming, DBMS, OOP and computer science.",
    icon: Code,
  },
  {
    title: "HR Interview",
    description: "Improve communication and interview confidence.",
    icon: MessageCircle,
  },
  {
    title: "Study Materials",
    description: "Organize your placement preparation resources.",
    icon: BookOpen,
  },
];

const Preparation = () => {
  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">
        <h1>Placement Preparation</h1>
        <p className="page-description">
          Improve your skills and prepare for interviews.
        </p>

        <div className="topic-grid">
          {topics.map((topic) => {
            const Icon = topic.icon;

            return (
              <div className="topic-card" key={topic.title}>
                <div className="stat-icon">
                  <Icon size={28} />
                </div>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
                <span className="coming-soon">Learning module</span>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Preparation;
