import { DataImg } from "./DataImg";
import { memo } from "react";
const QuestionButton = memo(({ num, isTick, onClick, isTickY }) => {
  return (
    <button
      onClick={onClick}
      className={
        isTick === true && isTickY === false
          ? "cell__updates1"
          : isTick === false && isTickY === true
            ? "cell yellow"
            : isTick === true && isTickY === true
              ? "super__cell"
              : "cell"
      }
      title={`Câu ${num}`}
    >
      {num}
    </button>
  );
});

const AnswerOption1 = memo(({ index, text, selectedIndex, onSelect }) => (
  <div className="ok__24">
    <button
      onClick={() => onSelect(index)}
      className={index === selectedIndex ? "cell__updates" : "cell"}
    ></button>
    <p>{text}</p>
  </div>
));

const AnswerOption2 = memo(({ index, text, selectedIndex, onSelect }) => (
  <div className="ok__24">
    <button
      onClick={() => onSelect(index)}
      className={index === selectedIndex ? "cell__updates" : "cell"}
    ></button>
    <p>{text}</p>
  </div>
));

const AnswerOption3 = memo(({ data, selected, onSelect }) => (
  <div className="judge-wrapper">
    <table className="judge-table">
      <thead>
        <tr>
          <th className="judge-content"></th>
          <th className="judge-header">Đúng</th>
          <th className="judge-header">Sai</th>
        </tr>
      </thead>
      <tbody>
        {data.options.map((text, i) => (
          <tr key={i}>
            <td className="judge-content">{text}</td>
            <td className="judge-col">
              <button
                onClick={() => onSelect(i, "true")}
                className={selected[i] === 1 ? "circle active" : "circle"}
              ></button>
            </td>
            <td className="judge-col">
              <button
                onClick={() => onSelect(i, "false")}
                className={selected[i] === 0 ? "circle active" : "circle"}
              ></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
));

const AnswerOption4 = memo(({ data, selected, onSelect }) => (
  <div className="div__box--active">
    {data.options.map((value, i) => (
      <div className="div__box--active--79" key={i}>
        <button
          onClick={() => onSelect(i)}
          className={selected[i] === 1 ? "box active" : "box"}
        ></button>
        <span>{value}</span>
      </div>
    ))}
  </div>
));

const AnswerOption5 = memo(({ data, selected, indexK5, handleDrop }) => {
  const positions = selected; // <-- dùng state lưu từ App.jsx

  const onDrop = (dropIdx, optionIdx) => {
    // Nếu ô đã bị chiếm → không cho thả
    if (positions.includes(dropIdx) && positions[optionIdx] !== dropIdx) return;

    handleDrop(optionIdx, dropIdx);
  };

  const handleDragEnd = (e, optionIdx) => {
    const x = e.clientX;
    const y = e.clientY;

    const isInside = document
      .elementsFromPoint(x, y)
      .some((el) => el.classList.contains("drop-zone"));

    // Nếu thả ra ngoài mọi drop-zone → quay về vị trí ban đầu
    if (!isInside) {
      handleDrop(optionIdx, null);
    }
  };

  return (
    <>
      {/* Button ban đầu (kéo) */}
      <div className="btn-box-container">
        {data.options.map((value, index) =>
          positions[index] === null ? (
            <button
              key={index}
              className="btn-option"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("optionIndex", index);
              }}
              onDragEnd={(e) => handleDragEnd(e, index)}
            >
              {value}
            </button>
          ) : null,
        )}
      </div>

      {/* Nội dung câu hỏi */}
      <p className="ok__135">{data.ques}</p>
      {DataImg[indexK5] !== 0 && (
        <img
          className="ok__139"
          src={DataImg[indexK5]}
          alt="ảnh câu hỏi"
          loading="lazy"
        />
      )}
      <p className="ok__145">{data.ques1}</p>

      <ul className="ul__kind5">
        {data.optionsQues.map((value, i) => (
          <li key={i} className="ok__153">
            {value.s1}
            <span
              className="drop-zone"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                const optionIndex = parseInt(
                  e.dataTransfer.getData("optionIndex"),
                );
                onDrop(i, optionIndex);
              }}
            >
              {/* Button đang nằm trong ô */}
              {positions.map((pos, idx) =>
                pos === i ? (
                  <button
                    key={idx}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("optionIndex", idx);
                    }}
                    onDragEnd={(e) => handleDragEnd(e, idx)}
                    className="btn-option1"
                  >
                    {data.options[idx]}
                  </button>
                ) : null,
              )}
            </span>
            {value.s2}
          </li>
        ))}
      </ul>
    </>
  );
});
// cho kind =7
const AnswerOption7 = memo(({ data, selected, indexK5, handleDrop }) => {
  const positions = selected; // <-- dùng state lưu từ App.jsx

  const onDrop = (dropIdx, optionIdx) => {
    // Nếu ô đã bị chiếm → không cho thả
    if (positions.includes(dropIdx) && positions[optionIdx] !== dropIdx) return;

    handleDrop(optionIdx, dropIdx);
  };

  const handleDragEnd = (e, optionIdx) => {
    const x = e.clientX;
    const y = e.clientY;

    const isInside = document
      .elementsFromPoint(x, y)
      .some((el) => el.classList.contains("drop-zone"));

    // Nếu thả ra ngoài mọi drop-zone → quay về vị trí ban đầu
    if (!isInside) {
      handleDrop(optionIdx, null);
    }
  };

  return (
    <>
      {/* Button ban đầu (kéo) */}
      <div className="btn-box-container">
        {data.options.map((value, index) =>
          positions[index] === null ? (
            <button
              key={index}
              className="btn-option"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("optionIndex", index);
              }}
              onDragEnd={(e) => handleDragEnd(e, index)}
            >
              {value}
            </button>
          ) : null,
        )}
      </div>

      {/* Nội dung câu hỏi */}
      <p className="ok__135">{data.ques}</p>
      {DataImg[indexK5] !== 0 && (
        <img
          className="ok__139"
          src={DataImg[indexK5]}
          alt="ảnh câu hỏi"
          loading="lazy"
        />
      )}
      <p className="ok__145">{data.ques1}</p>

      <div className="ok__250">
        {data.optionsQues.map((value, i) => (
          <span key={i} className="ok__254">
            {value}
            {i < data.optionsQues.length - 1 ? (
              <span
                className="drop-zone"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  const optionIndex = parseInt(
                    e.dataTransfer.getData("optionIndex"),
                  );
                  onDrop(i, optionIndex);
                }}
              >
                {/* Button đang nằm trong ô */}
                {positions.map((pos, idx) =>
                  pos === i ? (
                    <button
                      key={idx}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData("optionIndex", idx);
                      }}
                      onDragEnd={(e) => handleDragEnd(e, idx)}
                      className="btn-option1"
                    >
                      {data.options[idx]}
                    </button>
                  ) : null,
                )}
              </span>
            ) : undefined}
          </span>
        ))}
      </div>
    </>
  );
});

const AnswerOption6 = memo(({ data, selected, onSelect }) => (
  <div className="ok__294">
    {data.optionsQues.map((value, index) => (
      <p key={index}>
        {value.s1}
        <textarea
          rows={1}
          className="ok__290"
          value={selected[index]}
          onChange={(e) => onSelect(index, e.target.value)}
        ></textarea>
        {value.s2}
      </p>
    ))}
  </div>
));
const AnswerOption8 = memo(({ data, selected, onSelect }) => (
  <div className="ok__294">
    {data.optionsQues.map((value, index) => (
      <span key={index}>
        {value}
        {index < data.optionsQues.length - 1 ? (
          <textarea
            rows={1}
            className="ok__290"
            value={selected[index]}
            onChange={(e) => onSelect(index, e.target.value)}
          ></textarea>
        ) : undefined}
      </span>
    ))}
  </div>
));

const MarkButton = memo(({ active, onClick }) => (
  <button onClick={onClick} className={active ? "btn__save push" : "btn__save"}>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-6"
    >
      <path
        fillRule="evenodd"
        d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z"
        clipRule="evenodd"
      />
    </svg>
  </button>
));

/* ===================== QUESTION CONTENT ===================== */

const QuestionContent = memo(
  ({
    data,
    selected,
    onSelect,
    kind3Select,
    kind4Select,
    indexQues,
    handleDropKind5,
    handText6,
  }) => {
    if (data.kind === 1) {
      return (
        <>
          {DataImg[indexQues] !== 0 && (
            <img className="imgQ" loading="lazy" src={DataImg[indexQues]} />
          )}

          {data.options.map((text, idx) => (
            <AnswerOption1
              key={idx}
              index={idx}
              text={text}
              selectedIndex={selected}
              onSelect={onSelect}
            />
          ))}
        </>
      );
    }

    if (data.kind === 2) {
      return (
        <>
          <p className="ok__402">{data.ques1}</p>
          {DataImg[indexQues] !== 0 && (
            <img className="imgQ" loading="lazy" src={DataImg[indexQues]} />
          )}

          <div className="ok__408">
            {data.options.map((text, idx) => (
              <AnswerOption2
                key={idx}
                index={idx}
                text={text}
                selectedIndex={selected}
                onSelect={onSelect}
              />
            ))}
          </div>
        </>
      );
    }

    if (data.kind === 3) {
      return (
        <>
          <p className="ok__402">{data.ques1}</p>
          {DataImg[indexQues] !== 0 && (
            <img className="imgQ" loading="lazy" src={DataImg[indexQues]} />
          )}
          <AnswerOption3
            data={data}
            selected={selected}
            onSelect={kind3Select}
          />
        </>
      );
    }

    if (data.kind === 4) {
      return (
        <>
          {DataImg[indexQues] !== 0 && (
            <img className="imgQ" loading="lazy" src={DataImg[indexQues]} />
          )}
          <AnswerOption4
            data={data}
            selected={selected}
            onSelect={kind4Select}
          />
        </>
      );
    }

    if (data.kind === 5) {
      return (
        <>
          {DataImg[indexQues] !== 0 && (
            <img className="imgQ" loading="lazy" src={DataImg[indexQues]} />
          )}
          <AnswerOption5
            data={data}
            selected={selected}
            indexK5={indexQues}
            handleDrop={handleDropKind5} // <--- truyền prop
          />
        </>
      );
    }
    if (data.kind === 7) {
      return (
        <>
          {DataImg[indexQues] !== 0 && (
            <img className="imgQ" loading="lazy" src={DataImg[indexQues]} />
          )}
          <AnswerOption7
            data={data}
            selected={selected}
            indexK5={indexQues}
            handleDrop={handleDropKind5} // <--- truyền prop
          />
        </>
      );
    }

    if (data.kind === 6) {
      return (
        <>
          {DataImg[indexQues] !== 0 && (
            <img className="imgQ" loading="lazy" src={DataImg[indexQues]} />
          )}
          <AnswerOption6 data={data} selected={selected} onSelect={handText6} />
        </>
      );
    }
    if (data.kind === 8) {
      return (
        <>
          {DataImg[indexQues] !== 0 && (
            <img className="imgQ" loading="lazy" src={DataImg[indexQues]} />
          )}
          <AnswerOption8 data={data} selected={selected} onSelect={handText6} />
        </>
      );
    }

    return null;
  },
);
export {
  QuestionButton,
  AnswerOption1,
  AnswerOption2,
  AnswerOption3,
  AnswerOption4,
  AnswerOption5,
  AnswerOption6,
  AnswerOption7,
  AnswerOption8,
  MarkButton,
  QuestionContent,
};
