// 1,2:index
// 3,4,5,7:mảng [0,1]
// 6,8:mảng ["..","..."]
const Data = [
  {
    ques: "Trong mặt phẳng Oxy, phương trình nào sau đây là phương trình của đường tròn?",
    options: [
      "x² + 2y² – 4x – 8y + 1 = 0",
      "x² + y² – 4x + 6y – 12 = 0",
      "x² + y² – 2x – 8y + 20 = 0",
      "x²/4 + y²/2 = 1",
    ],
    answer: "2",
    kind: 1,
  },
  {
    ques: "Trong không gian Oxyz, cho mặt cầu (S): (x + 4)² + (y – 1)² + z² = 4. Tọa độ tâm và bán kính của mặt cầu (S) là:",
    options: [
      "I(−4; 1; 0), R = 2",
      "I(−4; 1; 0), R = 4",
      "I(4; −1; 0), R = 2",
      "I(4; −1; 0), R = 4",
    ],
    answer: "0",
    kind: 1,
  },
  {
    ques: "Nhận xét sau là đúng hay sai ?",
    ques1:
      "Trong không gian Oxyz, cho mặt cầu (S): (x + 4)² + (y – 1)² + z² = 4. Tọa độ tâm và bán kính của mặt cầu (S) là:",
    options: ["Đúng", "Sai"],
    answer: "0",
    kind: 2,
  },
  {
    ques: "Trong không gian Oxyz, cho mặt cầu (S): (x + 4)² + (y – 1)² + z² = 4. Tọa độ tâm và bán kính của mặt cầu (S) là:",
    ques1: "Các phát biểu sau đúng hay sai?",
    options: [
      "I(−4; 1; 0), R = 2",
      "I(−4; 1; 0), R = 4",
      "I(4; −1; 0), R = 2",
      "I(4; −1; 0), R = 4",
    ],
    answer: [1, 0, 1, 0],
    kind: 3,
  },
  {
    ques: "Trong không gian Oxyz, cho mặt cầu (S): (x + 4)² + (y – 1)² + z² = 4. Tọa độ tâm và bán kính của mặt cầu (S) là:",
    options: ["(1) đây là đề thi tsa", "(2)", "(3)", "(4)", "(5)", "(6)"],
    answer: [1, 0, 0, 0, 1, 1],
    kind: 4,
  },
  {
    options: [64, 32, 4],
    ques: "Cho hình lập phưng có cạnh 10cm",
    ques1:
      "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:",
    optionsQues: [
      {
        s1: "Độ dài đường chéo bằng",
        s2: "cm",
      },
      {
        s1: "Diện tích đường cong bằng",
        s2: "cm²",
      },
      {
        s1: "Diện tích hình thang bằng",
        s2: "cm²",
      },
    ],
    answer: "0",
    kind: 5, // dành cho những câu có gạch đầu dòng
  },
  {
    ques: "Điền số/từ thích hợp vào chỗ trống",
    optionsQues: [
      {
        s1: "Hình bình hành có",
        s2: "cạnh",
      },
      {
        s1: "Hình mười hai mặt đề có",
        s2: "cạnh",
      },
    ],
    answer: "0",
    kind: 6,
  },
  {
    // dành cho những câu có đoạn văn
    ques: "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:",
    ques1: "",
    options: ["phong cách phương tây", "ok try", "cố gắng xây dựng web"],
    optionsQues: [
      "Qua đoạn trích ta thấy rõ sự rối ren, trong ngoài không",
      "của anh Tư Bền. Dù lòng lo cho cha bao nhiêu, muốn đến bên cha như thế nào, dù sau màn có bật khóc nhưng khi đứng trên sân khấu, anh vẫn pha trò vận hoàn thành trách nhiệm của bản thân. Anh Tư Bền là một người có",
      "với công việc của mình. Không phải anh bất hiếu không muốn bên cha nhưng sức ép của những người có địa vị đã dồn ép anh phải thực hiện tốt công việc. Tác giả Nguyễn Công Hoan đã lên án xã hội Việt Nam lúc bấy giờ, nói lên những",
      "sau ánh đèn sân khấu hào quang của người nghệ sĩ, sự hy sinh cao cả của người nghệ sĩ cho khán giả và cuộc đời để từ đó chúng ta càng biết trân trọng những người nghệ sĩ hơn.",
    ],
    answer: "0",
    kind: 7,
  },
  {
    ques: "Điền số/từ thích hợp vào chỗ trống",
    optionsQues: [
      "Qua đoạn trích ta thấy rõ sự rối ren, trong ngoài không",
      "của anh Tư Bền. Dù lòng lo cho cha bao nhiêu, muốn đến bên cha như thế nào, dù sau màn có bật khóc nhưng khi đứng trên sân khấu, anh vẫn pha trò vận hoàn thành trách nhiệm của bản thân. Anh Tư Bền là một người có",
      "với công việc của mình. Không phải anh bất hiếu không muốn bên cha nhưng sức ép của những người có địa vị đã dồn ép anh phải thực hiện tốt công việc. Tác giả Nguyễn Công Hoan đã lên án xã hội Việt Nam lúc bấy giờ, nói lên những",
    ],
    answer: "0",
    kind: 8,
  },
  {
    options: [64, 32, 4],
    ques: "Cho hình lập phưng có cạnh 10cm",
    ques1:
      "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:",
    optionsQues: [
      { s1: "Độ dài đường chéo bằng", s2: "cm" },
      { s1: "Diện tích đường cong bằng", s2: "cm²" },
      { s1: "Diện tích hình thang bằng", s2: "cm²" },
    ],
    answer: "0",
    kind: 5,
  },
  {
    options: [64, 32, 4],
    ques: "Cho hình lập phưng có cạnh 10cm",
    ques1:
      "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:",
    optionsQues: [
      { s1: "Độ dài đường chéo bằng", s2: "cm" },
      { s1: "Diện tích đường cong bằng", s2: "cm²" },
      { s1: "Diện tích hình thang bằng", s2: "cm²" },
    ],
    answer: "0",
    kind: 5,
  },
  {
    options: [64, 32, 4],
    ques: "Cho hình lập phưng có cạnh 10cm",
    ques1:
      "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:",
    optionsQues: [
      { s1: "Độ dài đường chéo bằng", s2: "cm" },
      { s1: "Diện tích đường cong bằng", s2: "cm²" },
      { s1: "Diện tích hình thang bằng", s2: "cm²" },
    ],
    answer: "0",
    kind: 5,
  },
  {
    options: [64, 32, 4],
    ques: "Cho hình lập phưng có cạnh 10cm",
    ques1:
      "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:",
    optionsQues: [
      { s1: "Độ dài đường chéo bằng", s2: "cm" },
      { s1: "Diện tích đường cong bằng", s2: "cm²" },
      { s1: "Diện tích hình thang bằng", s2: "cm²" },
    ],
    answer: "0",
    kind: 5,
  },
  {
    options: [64, 32, 4],
    ques: "Cho hình lập phưng có cạnh 10cm",
    ques1:
      "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:",
    optionsQues: [
      { s1: "Độ dài đường chéo bằng", s2: "cm" },
      { s1: "Diện tích đường cong bằng", s2: "cm²" },
      { s1: "Diện tích hình thang bằng", s2: "cm²" },
    ],
    answer: "0",
    kind: 5,
  },
  {
    options: [64, 32, 4],
    ques: "Cho hình lập phưng có cạnh 10cm",
    ques1:
      "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:",
    optionsQues: [
      { s1: "Độ dài đường chéo bằng", s2: "cm" },
      { s1: "Diện tích đường cong bằng", s2: "cm²" },
      { s1: "Diện tích hình thang bằng", s2: "cm²" },
    ],
    answer: "0",
    kind: 5,
  },
  {
    options: [64, 32, 4],
    ques: "Cho hình lập phưng có cạnh 10cm",
    ques1:
      "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:",
    optionsQues: [
      { s1: "Độ dài đường chéo bằng", s2: "cm" },
      { s1: "Diện tích đường cong bằng", s2: "cm²" },
      { s1: "Diện tích hình thang bằng", s2: "cm²" },
    ],
    answer: "0",
    kind: 5,
  },
  {
    options: [64, 32, 4],
    ques: "Cho hình lập phưng có cạnh 10cm",
    ques1:
      "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:",
    optionsQues: [
      { s1: "Độ dài đường chéo bằng", s2: "cm" },
      { s1: "Diện tích đường cong bằng", s2: "cm²" },
      { s1: "Diện tích hình thang bằng", s2: "cm²" },
    ],
    answer: "0",
    kind: 5,
  },
  {
    options: [64, 32, 4],
    ques: "Cho hình lập phưng có cạnh 10cm",
    ques1:
      "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:",
    optionsQues: [
      { s1: "Độ dài đường chéo bằng", s2: "cm" },
      { s1: "Diện tích đường cong bằng", s2: "cm²" },
      { s1: "Diện tích hình thang bằng", s2: "cm²" },
    ],
    answer: "0",
    kind: 5,
  },
  {
    options: [64, 32, 4],
    ques: "Cho hình lập phưng có cạnh 10cm",
    ques1:
      "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:",
    optionsQues: [
      { s1: "Độ dài đường chéo bằng", s2: "cm" },
      { s1: "Diện tích đường cong bằng", s2: "cm²" },
      { s1: "Diện tích hình thang bằng", s2: "cm²" },
    ],
    answer: "0",
    kind: 5,
  },

  // (đã đủ 31 object)
];
export { Data };
