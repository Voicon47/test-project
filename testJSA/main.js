/**Mục tiêu của code là không tạo nhiều thẻ HTML thủ công nữa
 * 1. Tạo dữ liệu cho từng thẻ movie(Đặc biệt trong thẻ có thể click hành động riêng) để mở trang detail
 * 2. Trang detail cũng được render ra từ nội dung động
 */
const movieListEl = document.getElementById("movie-list");

function renderMovies(data) {
  movieListEl.innerHTML = "";

  data.forEach((movie) => { /// Dùng foreach thì nhanh hơn vì lấy ra toàn bộ, dùng for thì cần index để lấy
    const card = document.createElement("div");
    card.className = "movie-card"; /// tự thêm style vào nếu thích

    card.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title}" />
      <div class="movie-card-body">
        <h3 class="movie-card-title">${movie.title}</h3>
        <div class="movie-card-sub">
          <span>${movie.year}</span>
          <span>⭐ ${movie.rating}</span>
        </div>
      </div>
    `;

    // Click vào card -> chuyển sang detail.html kèm id trên URL ==>URL id chỗ này quan trọng
    card.addEventListener("click", () => {
      window.location.href = `detail.html?id=${movie.id}`;
    });

    movieListEl.appendChild(card);
  });
}

renderMovies(movies);
