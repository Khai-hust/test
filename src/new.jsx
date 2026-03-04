import React, { useState, useEffect, useCallback } from "react";

// Dữ liệu giả lập 40 câu hỏi
const mockQuestions = Array.from({ length: 40 }, (_, i) => ({
  id: i + 1,
  question: `Câu ${i + 1}: Nội dung câu hỏi trắc nghiệm minh họa tại đây...`,
  answers: ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
}));

const ExamPage = () => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // Lưu câu đã trả lời: {questionId: answer}
  const [bookmarks, setBookmarks] = useState(new Set()); // Lưu câu đánh dấu
  const [questionTimes, setQuestionTimes] = useState(Array(40).fill(0));
  const [totalTime, setTotalTime] = useState(60 * 60); // 60 phút
  const [activeQuestionTimer, setActiveQuestionTimer] = useState(0);

  // Xử lý đếm ngược tổng thời gian
  useEffect(() => {
    if (totalTime <= 0) return;
    const timer = setInterval(() => {
      setTotalTime((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [totalTime]);

  // Xử lý thời gian cho từng câu hỏi
  useEffect(() => {
    const timer = setInterval(() => {
      setQuestionTimes((prevTimes) => {
        const newTimes = [...prevTimes];
        newTimes[currentQuestionIdx] += 1;
        return newTimes;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentQuestionIdx]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleAnswerSelect = (answer) => {
    setAnswers((prev) => ({
      ...prev,
      [mockQuestions[currentQuestionIdx].id]: answer,
    }));
  };

  const toggleBookmark = () => {
    setBookmarks((prev) => {
      const newBookmarks = new Set(prev);
      if (newBookmarks.has(currentQuestionIdx + 1)) {
        newBookmarks.delete(currentQuestionIdx + 1);
      } else {
        newBookmarks.add(currentQuestionIdx + 1);
      }
      return newBookmarks;
    });
  };

  const completedCount = Object.keys(answers).length;
  const progressPercentage = (completedCount / 40) * 100;

  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      <div className="flex gap-6">
        {/* Khu vực câu hỏi */}
        <div className="w-3/4 bg-white p-6 rounded-lg shadow">
          <div className="flex justify-between items-center border-b pb-4 mb-4">
            <h1 className="text-2xl font-bold text-red-700">TSA</h1>
            <span className="font-semibold text-gray-700">
              Tư duy toán học (Luyện thi Online)
            </span>
          </div>

          <div className="flex justify-between items-start mb-4">
            <p className="text-lg font-medium text-gray-800">
              {mockQuestions[currentQuestionIdx].question}
            </p>
            <button
              onClick={toggleBookmark}
              className={`${bookmarks.has(currentQuestionIdx + 1) ? "text-yellow-500" : "text-gray-400"} hover:text-yellow-500`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill={
                  bookmarks.has(currentQuestionIdx + 1)
                    ? "currentColor"
                    : "none"
                }
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                />
              </svg>
            </button>
          </div>

          <div className="space-y-3">
            {mockQuestions[currentQuestionIdx].answers.map((answer, index) => (
              <label
                key={index}
                className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-blue-50 transition"
              >
                <input
                  type="radio"
                  name="answer"
                  className="h-4 w-4 text-blue-600"
                  checked={
                    answers[mockQuestions[currentQuestionIdx].id] === answer
                  }
                  onChange={() => handleAnswerSelect(answer)}
                />
                <span className="text-gray-700">{answer}</span>
              </label>
            ))}
          </div>

          <div className="flex justify-between items-center mt-8 pt-4 border-t">
            <button
              onClick={() =>
                setCurrentQuestionIdx((prev) => Math.max(0, prev - 1))
              }
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
            >
              Trước
            </button>
            <span className="text-sm text-gray-500">
              Thời gian câu này: {formatTime(questionTimes[currentQuestionIdx])}
            </span>
            <button
              onClick={() =>
                setCurrentQuestionIdx((prev) => Math.min(39, prev + 1))
              }
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Câu tiếp
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-1/4 bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2 text-gray-800">
            Thông tin thí sinh
          </h2>
          <p className="text-sm">
            Họ tên: <span className="font-bold">ok</span>
          </p>
          <div className="flex justify-between items-center mt-3 mb-4 bg-gray-100 p-2 rounded">
            <span className="text-sm">Thời gian còn lại</span>
            <span className="font-bold text-red-600 text-xl">
              {formatTime(totalTime)}
            </span>
            <button className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">
              Nộp bài
            </button>
          </div>

          <div className="border-t pt-4">
            <div className="flex gap-4 mb-3 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full border border-gray-400"></span>{" "}
                Chưa làm
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span> Đã
                làm
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-yellow-400"></span>{" "}
                Đánh dấu
              </span>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {mockQuestions.map((_, i) => {
                const isAnswered = answers[i + 1];
                const isBookmarked = bookmarks.has(i + 1);
                const isCurrent = i === currentQuestionIdx;

                return (
                  <button
                    key={i}
                    onClick={() => setCurrentQuestionIdx(i)}
                    className={`w-9 h-9 flex items-center justify-center rounded-full border text-sm font-medium transition
                                            ${isCurrent ? "border-blue-500 border-2" : "border-gray-300"}
                                            ${isAnswered ? "bg-blue-500 text-white" : ""}
                                            ${isBookmarked ? "bg-yellow-400 text-white" : ""}
                                            ${!isAnswered && !isBookmarked && !isCurrent ? "hover:bg-gray-100" : ""}
                                        `}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t">
            <p className="text-sm text-gray-600">
              Bạn đã hoàn thành{" "}
              <span className="font-bold text-gray-800">{completedCount}</span>
              /40 câu
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamPage;
