const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const roll = document.getElementById("roll").value.trim();
  const course = document.getElementById("course").value.trim();

  if (!name || !roll || !course) return;

  const row = document.createElement("tr");
  [name, roll, course].forEach(value => {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);
  });

  const actionCell = document.createElement("td");
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.className = "delete";
  deleteButton.addEventListener("click", () => row.remove());
  actionCell.appendChild(deleteButton);
  row.appendChild(actionCell);

  list.appendChild(row);
  form.reset();
});
