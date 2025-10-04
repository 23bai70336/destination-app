let destinations = [
  { id: 1, place: "Paris", country: "France" },
  { id: 2, place: "Tokyo", country: "Japan" },
  { id: 3, place: "New York", country: "USA" }
];

const list = document.getElementById("destinationList");
const placeInput = document.getElementById("placeInput");
const countryInput = document.getElementById("countryInput");
const addBtn = document.getElementById("addBtn");

function displayDestinations() {
  list.innerHTML = "";
  destinations.forEach(dest => {
    const li = document.createElement("li");
    li.innerHTML = `${dest.place}, ${dest.country} <button onclick="deleteDestination(${dest.id})">Delete</button>`;
    list.appendChild(li);
  });
}

function deleteDestination(id) {
  destinations = destinations.filter(d => d.id !== id);
  displayDestinations();
}

addBtn.addEventListener("click", () => {
  const place = placeInput.value.trim();
  const country = countryInput.value.trim();
  if (place && country) {
    const newDest = { id: Date.now(), place, country };
    destinations.push(newDest);
    displayDestinations();
    placeInput.value = "";
    countryInput.value = "";
  } else {
    alert("Please enter both place and country");
  }
});


displayDestinations();
