const addBtn = document.getElementById("add-btn");
const confirmBtn = document.querySelector(".confirmbtn");
const viewResults = document.getElementsByClassName("result-t-b")[0];
const totalCell = document.querySelector(".total-cell");

const inputF = document.getElementById("client-name");
const inputS = document.getElementById("source");
const inputT = document.getElementById("amount");

let editId = null;

function renderData() {
  const data = JSON.parse(localStorage.getItem("data")) || [];

  viewResults.innerHTML = data
    .map(
      (res) => `
    <tr>
      <td>${res.inputFValue}</td>
      <td>${res.inputSValue}</td>
      <td class="amount-cell">${Number(res.inputTValue).toFixed(2)}</td>
      <td class="control-cell">
        <i class="fa-solid fa-pen-to-square edit-icon" onclick="editRecord(${res.id})"></i>
        <i class="fa-solid fa-xmark delete-icon" onclick="deleteRecord(${res.id})"></i>
      </td>
    </tr>
  `,
    )
    .join("");

  const total = data.reduce((acc, cur) => acc + Number(cur.inputTValue), 0);
  totalCell.innerHTML = total.toFixed(2);
}

function editRecord(id) {
  const data = JSON.parse(localStorage.getItem("data")) || [];
  const record = data.find((item) => item.id == id);

  if (record) {
    inputF.value = record.inputFValue;
    inputS.value = record.inputSValue;
    inputT.value = record.inputTValue;

    editId = id;
    confirmBtn.style.display = "flex";
    addBtn.style.display = "none";
  }
}

confirmBtn.addEventListener("click", () => {
  if (!validateInputs()) return;

  const data = JSON.parse(localStorage.getItem("data")) || [];

  const updatedData = data.map((item) => {
    if (item.id === editId) {
      return {
        ...item,
        inputFValue: inputF.value,
        inputSValue: inputS.value,
        inputTValue: inputT.value,
      };
    }
    return item;
  });

  localStorage.setItem("data", JSON.stringify(updatedData));

  editId = null;
  confirmBtn.style.display = "none";
  addBtn.style.display = "flex";
  clearInputs();
  renderData();
});

function deleteRecord(id) {
  const data = JSON.parse(localStorage.getItem("data")) || [];
  const filtered = data.filter((del) => del.id != id);
  localStorage.setItem("data", JSON.stringify(filtered));
  renderData();
}

function validateInputs() {
  document.querySelectorAll(".error-msg").forEach((el) => el.remove());
  let isValid = true;
  [inputF, inputS, inputT].forEach((input) => {
    if (input.value.trim() === "") {
      isValid = false;
      input.style.borderColor = "red";
      const error = document.createElement("span");
      error.className = "error-msg";
      error.innerText = "Required";
      error.style.color = "red";
      input.parentElement.appendChild(error);
    } else {
      input.style.borderColor = "#e2e8f0";
    }
  });
  return isValid;
}

function clearInputs() {
  inputF.value = "";
  inputS.value = "";
  inputT.value = "";
}

addBtn.addEventListener("click", () => {
  if (!validateInputs()) return;

  const currentData = JSON.parse(localStorage.getItem("data")) || [];
  const newObj = {
    id: Date.now(),
    inputFValue: inputF.value,
    inputSValue: inputS.value,
    inputTValue: inputT.value,
  };

  currentData.push(newObj);
  localStorage.setItem("data", JSON.stringify(currentData));
  renderData();
  clearInputs();
});

renderData();
