const movies = [
  {
    id: 1,
    title: "Hành Tinh Cát: Phần 2",
    year: 2024,
    genre: "Khoa học viễn tưởng",
    rating: 8.6,
    poster: "https://picsum.photos/seed/dune/300/450",
    description:
      "Paul Atreides liên minh với Chani và người Fremen trong hành trình trả thù những kẻ đã hủy diệt gia tộc mình.",
  },
  {
    id: 2,
    title: "Kẻ Đánh Cắp Giấc Mơ",
    year: 2010,
    genre: "Hành động / Tâm lý",
    rating: 8.8,
    poster: "https://picsum.photos/seed/inception/300/450",
    description:
      "Một tên trộm chuyên xâm nhập tiềm thức để đánh cắp bí mật được giao nhiệm vụ ngược lại: cấy một ý tưởng vào tâm trí mục tiêu.",
  },
  {
    id: 3,
    title: "Hố Đen Tử Thần",
    year: 2014,
    genre: "Phiêu lưu / Viễn tưởng",
    rating: 8.7,
    poster: "https://picsum.photos/seed/interstellar/300/450",
    description:
      "Một nhóm phi hành gia du hành qua lỗ sâu vũ trụ nhằm tìm kiếm hành tinh mới cho nhân loại khi Trái Đất dần cạn kiệt tài nguyên.",
  },
  {
    id: 4,
    title: "Ký Sinh Trùng",
    year: 2019,
    genre: "Tâm lý / Giật gân",
    rating: 8.5,
    poster: "https://picsum.photos/seed/parasite/300/450",
    description:
      "Gia đình nghèo họ Kim từng bước xâm nhập vào cuộc sống của gia đình thượng lưu họ Park, kéo theo hàng loạt biến cố khó lường.",
  },
  {
    id: 4,
    title: "Ký Sinh Trùng",
    year: 2019,
    genre: "Tâm lý / Giật gân",
    rating: 8.5,
    poster: "https://picsum.photos/seed/parasite/300/450",
    description:
      "Gia đình nghèo họ Kim từng bước xâm nhập vào cuộc sống của gia đình thượng lưu họ Park, kéo theo hàng loạt biến cố khó lường.",
  },
  {
    id: 4,
    title: "Ký Sinh Trùng",
    year: 2019,
    genre: "Tâm lý / Giật gân",
    rating: 8.5,
    poster: "https://picsum.photos/seed/parasite/300/450",
    description:
      "Gia đình nghèo họ Kim từng bước xâm nhập vào cuộc sống của gia đình thượng lưu họ Park, kéo theo hàng loạt biến cố khó lường.",
  },

  {
    id: 4,
    title: "Ký Sinh Trùng",
    year: 2019,
    genre: "Tâm lý / Giật gân",
    rating: 8.5,
    poster: "https://picsum.photos/seed/parasite/300/450",
    description:
      "Gia đình nghèo họ Kim từng bước xâm nhập vào cuộc sống của gia đình thượng lưu họ Park, kéo theo hàng loạt biến cố khó lường.",
  },
  {
    id: 4,
    title: "Ký Sinh Trùng",
    year: 2019,
    genre: "Tâm lý / Giật gân",
    rating: 8.5,
    poster: "https://picsum.photos/seed/parasite/300/450",
    description:
      "Gia đình nghèo họ Kim từng bước xâm nhập vào cuộc sống của gia đình thượng lưu họ Park, kéo theo hàng loạt biến cố khó lường.",
  },
  {
    id: 4,
    title: "Ký Sinh Trùng",
    year: 2019,
    genre: "Tâm lý / Giật gân",
    rating: 8.5,
    poster: "https://picsum.photos/seed/parasite/300/450",
    description:
      "Gia đình nghèo họ Kim từng bước xâm nhập vào cuộc sống của gia đình thượng lưu họ Park, kéo theo hàng loạt biến cố khó lường.",
  },

  {
    id: 4,
    title: "Ký Sinh Trùng",
    year: 2019,
    genre: "Tâm lý / Giật gân",
    rating: 8.5,
    poster: "https://picsum.photos/seed/parasite/300/450",
    description:
      "Gia đình nghèo họ Kim từng bước xâm nhập vào cuộc sống của gia đình thượng lưu họ Park, kéo theo hàng loạt biến cố khó lường.",
  },
  {
    id: 4,
    title: "Ký Sinh Trùng",
    year: 2019,
    genre: "Tâm lý / Giật gân",
    rating: 8.5,
    poster: "https://picsum.photos/seed/parasite/300/450",
    description:
      "Gia đình nghèo họ Kim từng bước xâm nhập vào cuộc sống của gia đình thượng lưu họ Park, kéo theo hàng loạt biến cố khó lường.",
  },
  {
    id: 4,
    title: "Ký Sinh Trùng",
    year: 2019,
    genre: "Tâm lý / Giật gân",
    rating: 8.5,
    poster: "https://picsum.photos/seed/parasite/300/450",
    description:
      "Gia đình nghèo họ Kim từng bước xâm nhập vào cuộc sống của gia đình thượng lưu họ Park, kéo theo hàng loạt biến cố khó lường.",
  },
  {
    id: 4,
    title: "Ký Sinh Trùng",
    year: 2019,
    genre: "Tâm lý / Giật gân",
    rating: 8.5,
    poster: "https://picsum.photos/seed/parasite/300/450",
    description:
      "Gia đình nghèo họ Kim từng bước xâm nhập vào cuộc sống của gia đình thượng lưu họ Park, kéo theo hàng loạt biến cố khó lường.",
  },
  {
    id: 4,
    title: "Ký Sinh Trùng",
    year: 2019,
    genre: "Tâm lý / Giật gân",
    rating: 8.5,
    poster: "https://picsum.photos/seed/parasite/300/450",
    description:
      "Gia đình nghèo họ Kim từng bước xâm nhập vào cuộc sống của gia đình thượng lưu họ Park, kéo theo hàng loạt biến cố khó lường.",
  },

  {
    id: 4,
    title: "Ký Sinh Trùng",
    year: 2019,
    genre: "Tâm lý / Giật gân",
    rating: 8.5,
    poster: "https://picsum.photos/seed/parasite/300/450",
    description:
      "Gia đình nghèo họ Kim từng bước xâm nhập vào cuộc sống của gia đình thượng lưu họ Park, kéo theo hàng loạt biến cố khó lường.",
  },
];
