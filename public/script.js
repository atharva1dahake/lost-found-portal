console.log("script.js loaded");

/* =========================
   ADD ITEM
========================= */

async function addItem() {

  const title = document.getElementById("title").value;
  const description = document.getElementById("desc").value;
  const location = document.getElementById("location").value;
  const type = document.getElementById("type").value;
  const image = document.getElementById("image").files[0];

  const formData = new FormData();

  formData.append("title", title);
  formData.append("description", description);
  formData.append("location", location);
  formData.append("type", type);

  if (image) {
    formData.append("image", image);
  }

  const res = await fetch("/add", {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  console.log(data);

  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";
  document.getElementById("location").value = "";
  document.getElementById("image").value = "";

  loadItems();
}


/* =========================
   LOAD ITEMS
========================= */

async function loadItems() {

  const filter = document.getElementById("filterType")?.value;

  const res = await fetch("/items");
  let data = await res.json();

  if (filter) {
    data = data.filter(item => item.type === filter);
  }

  const div = document.getElementById("items");
  div.innerHTML = "";

  data.forEach(item => {

    const imagePath = item.image
      ? "/uploads/" + item.image
      : "https://via.placeholder.com/300x200?text=No+Image";

    div.innerHTML += `
    
    <div class="item">

      <span class="type-badge ${item.type}">
        ${item.type}
      </span>

      <img class="item-img" src="${imagePath}">

      <div class="item-content">

        <h3>${item.title}</h3>

        <p>
          ${item.description || "No description provided"}
        </p>

        <p>
          <b>📍 Location:</b> ${item.location}
        </p>

        ${
          item.status === "Claimed"
          ? `<span class="claimed">Claimed</span>`
          : `<button class="claim-btn" onclick="claimItem(${item.id})">Claim</button>`
        }

      </div>

    </div>
    
    `;
  });

}


/* =========================
   CLAIM ITEM
========================= */

async function claimItem(id) {

  const res = await fetch("/claim/" + id, {
    method: "POST"
  });

  const data = await res.json();

  if (data.success) {
    alert("Item claimed successfully");
  }

  loadItems();
}


/* =========================
   SEARCH ITEMS
========================= */

function searchItems() {

  const term = document.getElementById("search").value.toLowerCase();
  const items = document.querySelectorAll(".item");

  items.forEach(item => {

    const text = item.innerText.toLowerCase();

    if (text.includes(term)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }

  });

}


/* =========================
   INITIAL LOAD
========================= */

loadItems();