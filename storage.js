let inputBox = document.getElementById("input");
let btn = document.getElementById("btn");
let ul = document.getElementById("ul");

// Load items from localStorage
let items = JSON.parse(localStorage.getItem("items")) || [];

// Show items on frontend
items.forEach((value) => {
  createListItem(value);
});

// Add new item
btn.addEventListener("click", function () {
  let value = inputBox.value.trim();
  if (value === "") return;

  items.push(value);
  localStorage.setItem("items", JSON.stringify(items));

  createListItem(value);
  inputBox.value = "";
});

// Press Enter to add
inputBox.addEventListener("keypress", function (e) {
  if (e.key === "Enter") btn.click();
});

// Function to create li + update + delete
function createListItem(value) {
  let li = document.createElement("li");

  // Display span for item text
  let span = document.createElement("span");
  span.textContent = value;
  li.appendChild(span);

  // Create update button
  let updateBtn = document.createElement("button");
  updateBtn.textContent = "Update";

  // Update functionality
  updateBtn.addEventListener("click", function () {
    // 1️⃣ Replace span with input
    let editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = value;
    li.insertBefore(editInput, span);
    li.removeChild(span);
    editInput.focus();

    // 2️⃣ Save update on Enter or blur
    function saveUpdate() {
      let newValue = editInput.value.trim();
      if (newValue === "") return; // do not save empty

      // Update array
      let index = items.indexOf(value);
      items[index] = newValue;
      localStorage.setItem("items", JSON.stringify(items));

      // Update UI
      span.textContent = newValue;
      li.insertBefore(span, editInput);
      li.removeChild(editInput);

      // Update current value for future edits
      value = newValue;
    }

    editInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") saveUpdate();
    });

    editInput.addEventListener("blur", saveUpdate);
  });

  // Create delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = '<i class="ri-delete-bin-2-line"></i>';

  deleteBtn.addEventListener("click", function () {
    ul.removeChild(li);
    items = items.filter((item) => item !== value);
    localStorage.setItem("items", JSON.stringify(items));
  });

  li.appendChild(updateBtn);
  li.appendChild(deleteBtn);
  ul.appendChild(li);
}
