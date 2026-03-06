console.log("script.js loaded");

async function addItem() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("desc").value;
  const location = document.getElementById("location").value;
  const type = document.getElementById("type").value;

  const res = await fetch("/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description, location, type })
  });

  const data = await res.json();
  console.log("Response:", data);

  // Clear form after submission
  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";
  document.getElementById("location").value = "";

  loadItems();
}

async function loadItems() {
  const typeFilter = document.getElementById("filterType").value;

  const res = await fetch("/items");
  let data = await res.json();

  if(typeFilter) data = data.filter(item => item.type === typeFilter);

  const div = document.getElementById("items");
  div.innerHTML = "";

  data.forEach(item => {
    div.innerHTML += `
      <div class="item">
        <span class="type-badge ${item.type}">${item.type}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <p><b>Location:</b> ${item.location}</p>
      </div>
    `;
  });
}

// Search items by title/location/description
function searchItems() {
  const term = document.getElementById("search").value.toLowerCase();
  const items = document.querySelectorAll(".item");
  items.forEach(item => {
    const text = item.innerText.toLowerCase();
    item.style.display = text.includes(term) ? "block" : "none";
  });
}

// Initial load
loadItems();