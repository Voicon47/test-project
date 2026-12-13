const detailContainer = document.getElementById("movie-detail");

// 1. Lấy tham số ?id=... từ thanh địa chỉ đường dẫn URL nhé.
const params = new URLSearchParams(window.location.search);
const movieId = Number(params.get("id"));

// 2. Tìm phim tương ứng trong mảng movies (từ data.js)
const movie = movies.find((item) => item.id === movieId);

// 3. Render giao diện chi tiết
if (!movie) {
  detailContainer.innerHTML = `<p class="not-found">Không tìm thấy thông tin phim.</p>`;
} else {
  document.title = `${movie.title} - MovieBasic`;

  detailContainer.innerHTML = `
    <div class="detail-box">
      <img src="${movie.poster}" alt="${movie.title}" />
      <div class="detail-info">
        <h1>${movie.title}</h1>
        <p class="detail-meta">
          ${movie.year} • ${movie.genre} • ⭐ ${movie.rating}
        </p>
        <p class="detail-desc">${movie.description}</p>
        <button id="watch-btn" class="watch-btn">▶ Xem phim</button>
      </div>
    </div>
  `;
  /// Thêm sự kiện click xem phim ở đây nè
  document.getElementById("watch-btn").addEventListener("click", () => {
    alert(`Đang phát phim: ${movie.title}`);
  });
}
