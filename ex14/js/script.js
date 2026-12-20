const wonders = [
  {
    name: "Vịnh Hạ Long",
    description:
      "Gần 2.000 đảo đá vôi, di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    image: "1-vinh-ha-long.jpg",
    alt: "Cảnh ven biển ở Vịnh Hạ Long",
  },
  {
    name: "Hang Sơn Đoòng",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    image: "2-son-doong.jpg",
    alt: "Ánh sáng chiếu vào thảm cây xanh bên trong hang Sơn Đoòng",
  },
  {
    name: "Thác Bản Giốc",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    image: "3-thac-ban-gioc.jpg",
    alt: "Thác Bản Giốc đổ qua nhiều tầng đá giữa núi rừng",
  },
  {
    name: "Fansipan",
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    image: "4-fansipan.jpg",
    alt: "Cảnh núi Fansipan dưới bầu trời nhiều mây",
  },
  {
    name: "Đồng bằng sông Cửu Long",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    image: "5-mekong.jpg",
    alt: "Thuyền bè trên sông ở Đồng bằng sông Cửu Long",
  },
  {
    name: "Động Phong Nha",
    description: "Hệ thống hang động kỳ vĩ, di sản thiên nhiên thế giới.",
    image: "6-phong-nha.jpg",
    alt: "Các khối đá và nhũ đá bên trong động Phong Nha",
  },
];

const grid = document.getElementById("wonder-grid");

wonders.forEach((wonder, index) => {
  const card = document.createElement("article");
  card.className = "the";

  const image = document.createElement("img");
  image.src = `images/${wonder.image}`;
  image.alt = wonder.alt;

  const content = document.createElement("div");
  content.className = "card-content";

  const title = document.createElement("h2");
  title.textContent = `${index + 1}. ${wonder.name}`;

  const description = document.createElement("p");
  description.textContent = wonder.description;

  content.append(title, description);
  card.append(image, content);
  grid.append(card);
});
