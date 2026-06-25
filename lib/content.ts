// ─────────────────────────────────────────────────────────────────────────
//  NỘI DUNG TRANG  —  lấy thật từ file Figma (frame Desktop-19).
//  Chỉnh sửa câu chữ ở đây là cập nhật toàn site.
//  (Một vài lỗi chính tả gốc trong Figma được giữ nguyên: Lourve, Chantily,
//   "lần tiên"... bạn muốn sửa thì báo mình.)
// ─────────────────────────────────────────────────────────────────────────

const F = "/figma";

export const img = {
  heroFace: `${F}/imgTextureLa3.png`,
  silk: `${F}/imgTextureLa2.png`,
  oldWoman: `${F}/imgAsset2MRng1.png`,
  director: `${F}/imgRum73131.jpg`,
  louvre: `${F}/imgOuhtCompSc003V01.png`,
  whoIs: [
    `${F}/imgHoangThTh23.jpg`,
    `${F}/imgHoangThTh13.png`,
    `${F}/imgHoangThTh22.jpg`,
  ],
  filmStills: [
    `${F}/imgOuhtCompSc003V01.png`,
    `${F}/imgOuhtCompSc004V012.png`,
    `${F}/imgOuhtCompSc005V012.png`,
    `${F}/imgOuhtCompSc006V011.png`,
    `${F}/imgOuhtCompSc011V011.png`,
    `${F}/imgOuhtCompSc018V012.png`,
  ],
  behind: [
    `${F}/imgZ70487636289353Ed221E14640570Dc09673E7404B707C2.png`,
    `${F}/imgZ69055310444601Cde61F57E382Bb8B7Fd5Cf39160E9652.png`,
    `${F}/imgPhoto40202508151052572.png`,
    `${F}/imgPhoto34202508151052572.png`,
    `${F}/imgZ6741443097913Fa288Ebd650Bcf32507Ca5D84B555C972.png`,
    `${F}/imgNhTrenBiaM2.png`,
  ],
};

export const site = {
  brand: "Hoàng Thị Thế",
  tagline: "Fate & Destiny",
};

export const nav = {
  links: [
    { label: "Câu chuyện", href: "#cau-chuyen" },
    { label: "Dòng thời gian", href: "#timeline" },
    { label: "Hình ảnh phim", href: "#hinh-anh-phim" },
    { label: "Hậu trường", href: "#hau-truong" },
    { label: "Tin tức", href: "#tin-tuc" },
  ],
  cta: { label: "Xem teaser", href: "#" },
};

export const hero = {
  title: "Hoàng Thị Thế",
  subtitle: "Fate & Destiny",
  intro:
    "Một người con gái của thủ lĩnh nghĩa quân, bị giằng xé giữa cội nguồn anh hùng và sự nuôi dưỡng của kẻ thù.",
};

export const whoIs = {
  kicker: "Hoàng Thị Thế là ai?",
  tags: ["Công chúa", "Hoạt hoạ", "Lịch sử"],
  body: [
    "Hoàng Thị Thế sinh năm 1901, trong căn cứ Yên Thế nơi cha bà, Hoàng Hoa Thám, lãnh đạo cuộc khởi nghĩa chống thực dân Pháp kéo dài suốt hàng chục năm. Cô bé Thế lớn lên giữa tình yêu thương của cha mẹ, sự chở che của nghĩa quân, sớm bộc lộ tư chất thông minh, lanh lợi.",
  ],
  caption: "Hoàng Thị Thế rạng rỡ trong đám cưới, 1945",
};

export const director = {
  kicker: "Tuyên ngôn đạo diễn",
  quote:
    "Cuộc đời Hoàng Thị Thế từng được bao phủ bởi một “lời tiên tri” – rằng bà sẽ mãi mãi chỉ là biểu tượng của một thân phận bị định đoạt: con gái của thủ lĩnh Yên Thế, kỷ vật sống của một cuộc chiến đã qua, một “con tin hoàng gia” giữa đất Pháp. Tôi không đi tìm sự giật gân. Tôi tìm sự lặng im của một số phận tưởng chừng đã bị định đoạt nhưng lại biết tự mình viết tiếp. Phim không chỉ là hành trình lần theo dấu vết của bà, mà còn là lời tự vấn: con người có thể phá vỡ những tiên tri, vượt thoát định mệnh, và giữ lấy nhân phẩm của mình thế nào khi bị cuốn vào cơn sóng dữ của lịch sử?",
  name: "Đạo diễn Nguyễn Hồng Quân",
};

// Dòng thời gian — năm + sự kiện lấy đúng theo thiết kế.
export const timeline = [
  { year: "1901", text: "Sinh ra tại đồn Phồn Xương (Yên Thế)", image: `${F}/imgHhtCc3B9NgConVc3A0Cc3A1U11.jpg` },
  { year: "1910", text: "Đặng Thị Nhu qua đời", image: `${F}/imgDngThNhuCropped1.jpg` },
  { year: "1911", text: "Hoàng Thị Thế bị đưa về Hải Phòng", image: `${F}/imgZ7413567259943Aee60E23E91C5399Dbdbd65309040Dfc1.jpg` },
  { year: "1913", text: "Hoàng Thị Thế bỏ trốn. Đề Thám qua đời (suy đoán)", image: `${F}/imgOuhtCompSc006V011.png` },
  { year: "1916", text: "Hoàng Thị Thế bị cải tạo", image: `${F}/imgZ73848623389295387B596A60Ce6C69A411B3A51B482Fe1.jpg` },
  { year: "1920", text: "Hoàng Thị Thế tình cờ gặp Nguyễn Ái Quốc tại bảo tàng Lourve", image: `${F}/imgOuhtCompSc003V01.png` },
  { year: "1923", text: "Hoàng Thị Thế về nước lần tiên trên con tàu S.S Chantily, cập cảng Sài Gòn", image: `${F}/imgOuhtCompSc023V012.png` },
  { year: "1927", text: "Hoàng Thị Thế trở lại Pháp", image: `${F}/imgOuhtCompSc018V012.png` },
  { year: "1931", text: "Hoàng Thị Thế kết hôn với Robert Bourgès", image: `${F}/imgPhoto27202508151052572.png` },
];

export const film = {
  heading: "Hình ảnh phim",
  intro:
    "Những khung hình trích từ bộ phim — nơi câu chuyện đời thực được tái hiện bằng phong cách hoạt hình kết hợp tư liệu lịch sử.",
  stills: img.filmStills,
};

export const behind = {
  heading: "Chuyện hậu trường",
  kicker: "Phía sau ống kính",
  body: [
    "Trong hành trình nghiên cứu phát triển nội dung bộ phim về Hoàng Thị Thế, chúng tôi bắt đầu từ việc lần theo những dấu vết còn sót lại của bà Thế: từ những chuyến trở về Phồn Xương – nơi tuổi thơ bà bắt đầu, đến căn nhà cũ ở khu tập thể Văn Chương – nơi bà sống những năm cuối đời, gặp gỡ những nhân vật từng quen biết bà.",
    "Mỗi chi tiết tại nơi chúng tôi đi qua: tiếng trẻ con vang lên từ nhà trẻ cũ, cơn mưa bất chợt trên Đền Thề, hay những bức thư 4–5 trang bà gửi cho con trai… đều trở thành chất liệu sống động góp phần tái hiện lại câu chuyện cuộc đời của bà Hoàng Thị Thế.",
  ],
  photos: img.behind,
};

export const credits = {
  heading: "Đội ngũ sản xuất",
  groups: [
    { role: "Sản xuất", names: ["Cao Phượng Diễm", "Nghiêm Quỳnh Trang", "Như Lê"] },
    { role: "Sản xuất bởi", names: ["DeeDee Animation Studio", "Avalook"] },
    { role: "Biên kịch", names: ["Phạm Đình Hải", "Nghiêm Quỳnh Trang"] },
    { role: "Điều phối dự án", names: ["Phạm Vĩnh Anh"] },
    { role: "Ban truyền thông", names: ["Nguyễn Hồng Dung", "Nguyễn Hương Trà", "Hoàng Phương Linh"] },
  ],
};

export const partners = {
  heading: "Đối tác và nhà tài trợ",
  kicker: "Cùng đồng hành",
  groups: [
    { role: "Nhà tài trợ", names: ["Dòng họ Hoàng - Huỳnh"] },
    { role: "Nhà sản xuất liên kết", names: ["Lê Hoài Thu"] },
    { role: "Hỗ trợ truyền thông", names: ["Goutrends", "Bà Đồng", "Dreamage.asia"] },
  ],
};

export const news = {
  heading: "Tin tức",
  items: [
    {
      date: "Tháng 1, 2025",
      title: "Dự án phim về hậu duệ Đề Thám chính thức bắt đầu sản xuất",
      excerpt:
        "Avalook công bố khởi động dự án phim tài liệu nghệ thuật về Hoàng Thị Thế, con gái của lãnh tụ khởi nghĩa Yên Thế Hoàng Hoa Thám.",
      image: `${F}/imgHhtCc3B9NgConVc3A0Cc3A1U11.jpg`,
    },
    {
      date: "Tháng 3, 2025",
      title: "Teaser đầu tiên của bộ phim ra mắt, gây xúc động cộng đồng",
      excerpt:
        "Đoạn giới thiệu ngắn với phong cách hoạt hình độc đáo kết hợp tư liệu lịch sử đã thu hút hàng chục nghìn lượt xem trong 24 giờ đầu.",
      image: `${F}/imgOuhtCompSc011V011.png`,
    },
    {
      date: "Tháng 5, 2025",
      title: "Hoàng Thị Thế – Fate & Destiny ra mắt tại Liên hoan Phim Quốc tế",
      excerpt:
        "Bộ phim tài liệu về cuộc đời Hoàng Thị Thế chính thức được giới thiệu tại liên hoan phim quốc tế, nhận được sự chú ý của giới phê bình và khán giả.",
      image: `${F}/imgOuhtCompSc005V012.png`,
    },
  ],
};
