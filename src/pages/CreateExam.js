import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Timer from "../components/Timer";
import { AuthContext } from "../context/AuthContext"; 

export default function CreateExam() {
  const { id } = useParams(); 
  const [exam, setExam] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState({});
  const { user } = useContext(AuthContext); 

  useEffect(() => {
    const fetchExam = async () => {
      try {
        const res = await api.get(`/exams/${id || 1}`);
        setExam(res.data);
      } catch (err) {
        console.error("Error fetching exam:", err);
      }
    };
    fetchExam();
  }, [id]);

  const handleAnswerChange = (index, value) => {
    setAnswers({ ...answers, [index]: value });
  };

  const handleFinish = async () => {
    setSubmitted(true);
    console.log("User answers:", answers);

    try {
      const payload = {
        score: 100,
        userId: user?.id,  
        examId: exam.id
      };

      const res = await api.post("/results", payload);
      console.log("Result saved:", res.data);
    } catch (err) {
      console.error("Error saving result:", err);
    }
  };

  if (!exam) {
    return <p>Loading exam...</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Exam Page</h2>
      <h3 className="mb-2">{exam.title}</h3>
      <Timer duration={exam.duration || 60} onFinish={handleFinish} />

      {/* ✅ Questions render */}
      {exam.questions?.map((q, index) => (
        <div key={index} className="mt-4">
          <p className="font-semibold">{q.text}</p>
          <input
            type="text"
            placeholder="Your answer"
            className="border p-2 w-full"
            value={answers[index] || ""}
            onChange={(e) => handleAnswerChange(index, e.target.value)}
          />
        </div>
      ))}

      {!submitted ? (
        <button
          onClick={handleFinish}
          className="bg-blue-600 text-white px-4 py-2 mt-4 rounded"
        >
          Submit Exam
        </button>
      ) : (
        <p className="text-green-600 font-bold mt-4">Exam Submitted!</p>
      )}
    </div>
  );
}
