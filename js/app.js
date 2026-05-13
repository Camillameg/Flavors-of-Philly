/* ============================================================
   Flavors of Philly — Reviews (localStorage)
   ============================================================ */

function getReviews(restaurantId) {
  var data = localStorage.getItem("reviews_" + restaurantId);
  return data ? JSON.parse(data) : [];
}

function saveReview(restaurantId, review) {
  var reviews = getReviews(restaurantId);
  reviews.unshift(review);
  localStorage.setItem("reviews_" + restaurantId, JSON.stringify(reviews));
}

function renderReviews(restaurantId) {
  var reviews = getReviews(restaurantId);
  var container = document.getElementById("reviewsList");
  var countEl = document.getElementById("reviewCount");

  if (countEl) countEl.textContent = reviews.length;

  if (!container) return;

  if (reviews.length === 0) {
    container.innerHTML = '<div class="no-reviews">No reviews yet. Be the first to share your experience!</div>';
    return;
  }

  container.innerHTML = reviews.map(function (r) {
    var stars = "";
    for (var i = 0; i < 5; i++) {
      stars += i < r.rating ? "\u2605" : "\u2606";
    }
    return '<div class="review-item">' +
      '<div class="review-header">' +
        '<span class="review-name">' + escapeHtml(r.name) + '</span>' +
        '<span class="review-stars">' + stars + '</span>' +
      '</div>' +
      '<div class="review-date">' + r.date + '</div>' +
      '<div class="review-text">' + escapeHtml(r.text) + '</div>' +
    '</div>';
  }).join("");
}

function escapeHtml(str) {
  var div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function initReviewForm(restaurantId) {
  var form = document.getElementById("reviewForm");
  if (!form) return;

  var selectedRating = 0;
  var stars = document.querySelectorAll(".star-rating .star");

  stars.forEach(function (star, idx) {
    star.addEventListener("click", function () {
      selectedRating = idx + 1;
      stars.forEach(function (s, i) {
        s.classList.toggle("active", i < selectedRating);
      });
    });

    star.addEventListener("mouseenter", function () {
      stars.forEach(function (s, i) {
        s.classList.toggle("active", i <= idx);
      });
    });
  });

  document.querySelector(".star-rating").addEventListener("mouseleave", function () {
    stars.forEach(function (s, i) {
      s.classList.toggle("active", i < selectedRating);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("reviewName").value.trim();
    var text = document.getElementById("reviewText").value.trim();

    if (!name) { alert("Please enter your name."); return; }
    if (selectedRating === 0) { alert("Please select a rating."); return; }
    if (!text) { alert("Please write a review."); return; }

    saveReview(restaurantId, {
      name: name,
      rating: selectedRating,
      text: text,
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    });

    form.reset();
    selectedRating = 0;
    stars.forEach(function (s) { s.classList.remove("active"); });
    renderReviews(restaurantId);
  });

  renderReviews(restaurantId);
}
