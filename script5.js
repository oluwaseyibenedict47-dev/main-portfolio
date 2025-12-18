const form = document.getElementById("reviewForm");
const reviewsList = document.getElementById("reviewsList");

let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

function displayReviews() {
  reviewsList.innerHTML = "";

  reviews.forEach(r => {
    const div = document.createElement("div");
    div.className = "card mb-3 shadow-sm";
    div.innerHTML = `
      <div class="card-body">
        <p class="mb-1">"${r.text}"</p>
        <small class="text-muted">— ${r.name}</small>
      </div>
    `;
    reviewsList.appendChild(div);
  });
}

displayReviews();

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const text = document.getElementById("review").value;

  reviews.push({ name, text });
  localStorage.setItem("reviews", JSON.stringify(reviews));

  form.reset();
  displayReviews();
});