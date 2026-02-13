const titleInput = document.getElementById("title");
const dateInput = document.getElementById("date");
const categoryInput = document.getElementById("category");
const descInput = document.getElementById("desc");

const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const sampleBtn = document.getElementById("sampleBtn");

const eventList = document.getElementById("eventList");


// ADD EVENT — create elements directly
addBtn.onclick = function () {

  if (titleInput.value === "" || dateInput.value === "") {
    alert("Enter title and date");
    return;
  }

  // create card div
  const card = document.createElement("div");
  card.className = "event";

  // create title
  const h3 = document.createElement("h3");
  h3.textContent = titleInput.value;

  // create info line
  const info = document.createElement("p");
  info.textContent = dateInput.value + " - " + categoryInput.value;

  // create description
  const desc = document.createElement("p");
  desc.textContent = descInput.value;

  // create delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";

  // delete using DOM remove
  delBtn.onclick = function () {
    card.remove();
  };

  // assemble card
  card.appendChild(h3);
  card.appendChild(info);
  card.appendChild(desc);
  card.appendChild(delBtn);

  // add to page
  eventList.appendChild(card);

  // clear form
  titleInput.value = "";
  dateInput.value = "";
  descInput.value = "";
};


// CLEAR ALL — remove all children
clearBtn.onclick = function () {
  eventList.innerHTML = "";
};


// SAMPLE EVENTS — also DOM only
sampleBtn.onclick = function () {
  createSample("Tech Conference", "2026-03-12", "Conference", "AI Event");
  createSample("Team Meeting", "2026-03-15", "Meeting", "Project review");
};


function createSample(title, date, cat, description) {

  const card = document.createElement("div");
  card.className = "event";

  const h3 = document.createElement("h3");
  h3.textContent = title;

  const info = document.createElement("p");
  info.textContent = date + " - " + cat;

  const desc = document.createElement("p");
  desc.textContent = description;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = () => card.remove();

  card.append(h3, info, desc, delBtn);
  eventList.appendChild(card);
}
