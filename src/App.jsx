import "./luyendeToanTSA.css";
import { useEffect, useState, useRef, useCallback } from "react";
import logo1 from "./tsa.png";
import { Data } from "./Data1";
import { DataImg } from "./DataImg";

/* ===================== MEMO COMPONENTS ===================== */
import { QuestionContent, QuestionButton, MarkButton } from "./ok.jsx";

/* ===================== MAIN APP ===================== */

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // --- Thay đổi: Dùng useState thay vì useRef cho thời gian để giao diện cập nhật ---
  const [questionTimes, setQuestionTimes] = useState(Array(40).fill(0));
  const [totalSeconds, setTotalSeconds] = useState(60 * 60); // 60 phút

  const mangAn = useRef(Array(40).fill(null));
  const tick = useRef(Array(40).fill(0));
  const tickY = useRef(Array(40).fill(0));

  const [indexQues, changeIndexQues] = useState(0);
  const [, forceRerender] = useState(0);
  const [nop, changeNopBai] = useState(false);
  const [childFirst, changeChildFirst] = useState(0);
  const [childSecond, changeChildSecond] = useState(0);

  // --- Cấu trúc dữ liệu cho các loại câu hỏi (giữ nguyên) ---
  if (
    (Data[indexQues].kind === 3 || Data[indexQues].kind === 4) &&
    mangAn.current[indexQues] === null
  ) {
    mangAn.current[indexQues] = Array(Data[indexQues].options.length).fill(2);
  }
  if (Data[indexQues].kind === 5 && mangAn.current[indexQues] === null) {
    mangAn.current[indexQues] = Array(Data[indexQues].optionsQues.length).fill(
      null,
    );
  }
  if (Data[indexQues].kind === 6 && mangAn.current[indexQues] === null) {
    mangAn.current[indexQues] = Array(Data[indexQues].optionsQues.length).fill(
      "",
    );
  }
  if (Data[indexQues].kind === 8 && mangAn.current[indexQues] === null) {
    mangAn.current[indexQues] = Array(Data[indexQues].optionsQues.length).fill(
      "",
    );
  }
  if (Data[indexQues].kind === 7 && mangAn.current[indexQues] === null) {
    mangAn.current[indexQues] = Array(Data[indexQues].optionsQues.length).fill(
      null,
    );
  }

  // --- Các hàm xử lý câu hỏi (giữ nguyên logic) ---
  const handleDropKind5 = (optionIndex, dropIndex) => {
    const a = [...mangAn.current[indexQues]];
    if (dropIndex === null) {
      a[optionIndex] = null;
    } else {
      a[optionIndex] = dropIndex;
    }
    mangAn.current[indexQues] = a;
    if (tick.current[indexQues] === 0) {
      tick.current[indexQues] = 1;
      changeChildFirst((p) => p + 1);
    }
    forceRerender((x) => x + 1);
  };

  const handleSelect = useCallback(
    (i) => {
      mangAn.current[indexQues] = i;
      if (tick.current[indexQues] === 0) {
        tick.current[indexQues] = 1;
        changeChildFirst((p) => p + 1);
      }
      forceRerender((x) => x + 1);
    },
    [indexQues],
  );

  const quesKind3 = useCallback(
    (i, v) => {
      const a = [...mangAn.current[indexQues]];
      a[i] = v === "true" ? 1 : 0;
      mangAn.current[indexQues] = a;
      if (tick.current[indexQues] === 0) {
        tick.current[indexQues] = 1;
        changeChildFirst((p) => p + 1);
      }
      forceRerender((x) => x + 1);
    },
    [indexQues],
  );

  const quesKind4 = useCallback(
    (i) => {
      const a = [...mangAn.current[indexQues]];
      a[i] = a[i] === 2 ? 1 : 2;
      mangAn.current[indexQues] = a;
      if (tick.current[indexQues] === 0) {
        tick.current[indexQues] = 1;
        changeChildFirst((p) => p + 1);
      }
      forceRerender((x) => x + 1);
    },
    [indexQues],
  );

  const handText6 = useCallback(
    (i, v) => {
      const a = [...mangAn.current[indexQues]];
      a[i] = v;
      if (tick.current[indexQues] === 0) {
        tick.current[indexQues] = 1;
        changeChildFirst((p) => p + 1);
      }
      mangAn.current[indexQues] = a;
      forceRerender((x) => x + 1);
    },
    [indexQues],
  );

  const handleMark = useCallback(() => {
    if (tickY.current[indexQues] === 0) {
      tickY.current[indexQues] = 1;
      changeChildSecond((p) => p + 1);
    } else {
      tickY.current[indexQues] = 0;
      changeChildSecond((p) => p - 1);
    }
    forceRerender((x) => x + 1);
  }, [indexQues]);

  // --- Thay đổi: Logic Thời gian ---

  // 1. Timer for each question (Đếm thời gian từng câu)
  useEffect(() => {
    const timer = setInterval(() => {
      setQuestionTimes((prevTimes) => {
        const newTimes = [...prevTimes];
        newTimes[indexQues] += 1;
        return newTimes;
      });
    }, 1000);

    // Dọn dẹp timer khi chuyển câu hỏi
    return () => clearInterval(timer);
  }, [indexQues]);

  // 2. Global countdown (Đếm ngược tổng thời gian)
  useEffect(() => {
    if (totalSeconds <= 0) return; // Dừng nếu hết giờ

    const timer = setInterval(() => {
      setTotalSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [totalSeconds]);

  // Hàm định dạng thời gian mm:ss
  const formatTime = (s) => {
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  };

  const handlePrev = () => indexQues > 0 && changeIndexQues(indexQues - 1);
  const handleNext = () => indexQues < 39 && changeIndexQues(indexQues + 1);

  // --- Logic Fullscreen (giữ nguyên) ---
  const [isFull, setIsFull] = useState(false);
  const enterFullscreen = () => {
    const el = document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
  };

  useEffect(() => {
    const onChange = () => {
      setIsFull(
        !!(document.fullscreenElement || document.webkitFullscreenElement),
      );
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);

  return (
    <>
      {/* Màn hình chờ/Fullscreen button (giữ nguyên) */}
      {!isFull && !nop && (
        <div className="div__click--to--hire">
          <h2>Trải nghiệm làm bài tốt nhất!</h2>
          <button className="btn-ok" onClick={enterFullscreen}>
            Tiếp tục / Màn hình
          </button>
        </div>
      )}

      {nop && (
        <div className="div__click--to--hire">
          <h2>Bạn xác nhận nộp bài chứ?</h2>
          <a className="btn-ok" href="/">
            Tiếp tục / Màn hình
          </a>
        </div>
      )}

      <header>
        <button className="menu-toggle" onClick={() => setIsMenuOpen(true)}>
          ☰ Danh sách câu
        </button>

        <figure className="figure">
          <img className="img__218" src={logo1} alt="TSA Logo" />
          <strong className="strong__218">TSA - Tư duy toán học</strong>
        </figure>
      </header>

      <main>
        <section className={`div__nav ${isMenuOpen ? "active" : ""}`}>
          <button className="close-menu" onClick={() => setIsMenuOpen(false)}>
            ×
          </button>
          <div className="article__intro">
            <article className="article__intro--1">
              <h2 className="h2__229">Thông tin thí sinh</h2>
            </article>
            <article className="article__intro--2">
              <h4 className="h4__234">Họ tên</h4>
              <span>ok</span>
            </article>
          </div>

          <div className="time__father">
            <h3 className="h3__240">Thời gian còn lại :</h3>
            <div>
              <span className="span__242">
                {/* --- Thay đổi: Hiển thị tổng thời gian đếm ngược --- */}
                {formatTime(totalSeconds)}
              </span>
              <button
                onClick={() => changeNopBai(true)}
                className="submit-btn-red"
              >
                Nộp bài
              </button>
            </div>
          </div>

          <nav className="nav">
            <div className="color">
              <span>Chỉ thị màu sắc</span>
              <button className="cell">{40 - childFirst}</button>
              <button className="cell cell__first">{childFirst}</button>
              <button className="cell yellow">{childSecond}</button>
            </div>

            <div className="grid">
              {Array.from({ length: 40 }, (_, i) => (
                <QuestionButton
                  key={i}
                  num={i + 1}
                  isTick={tick.current[i] === 1}
                  isTickY={tickY.current[i] === 1}
                  onClick={() => changeIndexQues(i)}
                />
              ))}
            </div>
          </nav>

          <article className="ban__hoan--thanh">
            <div className="div__276">
              <p>Bạn đã hoàn thành</p>
              <span>
                <strong>{childFirst + "/40"}</strong>
                câu
              </span>
            </div>
            <div className="div__283">
              <div className="progress">
                <div
                  style={{
                    height: "100%",
                    background: "#e14b4b",
                    borderRadius: "4px",
                    transition: "width 0.3s ease",
                    width: `${Math.ceil((childFirst / 40) * 100)}%`,
                  }}
                ></div>
              </div>
              <span>{Math.ceil((childFirst / 40) * 100) + "%"}</span>
            </div>
            <div className="connection">
              <span className="dot__green"></span>
              <span className="text__connect">Đã kết nối với máy chủ</span>
            </div>
          </article>
        </section>

        <section className="question" aria-label="Khu vực hiển thị câu hỏi">
          <div className="div__304">
            <button className="cell__305">{indexQues + 1}</button>
            {(Data[indexQues].kind <= 4 ||
              Data[indexQues].kind === 6 ||
              Data[indexQues].kind === 8) && (
              <p
                style={
                  Data[indexQues].kind === 6 || Data[indexQues].kind === 8
                    ? { fontWeight: "500" }
                    : undefined
                }
              >
                {Data[indexQues].ques}
              </p>
            )}
          </div>

          <QuestionContent
            data={Data[indexQues]}
            selected={mangAn.current[indexQues]}
            onSelect={handleSelect}
            kind3Select={quesKind3}
            kind4Select={quesKind4}
            indexQues={indexQues}
            handleDropKind5={handleDropKind5}
            handText6={handText6}
          />

          <MarkButton
            active={tickY.current[indexQues] === 1}
            onClick={handleMark}
          />
        </section>
      </main>

      <footer>
        <div className="nav-buttons">
          <button onClick={handlePrev} className="btn-prev" title="Câu trước">
            &lt;
          </button>
          <button onClick={handleNext} className="btn-next" title="Câu sau">
            Câu tiếp &gt;
          </button>
        </div>

        <div className="div__351">
          <p>Thời gian làm câu hiện tại : </p>
          <span>
            {/* --- Thay đổi: Hiển thị thời gian từng câu --- */}
            {formatTime(questionTimes[indexQues])}
          </span>
        </div>
      </footer>
    </>
  );
}

export default App;
