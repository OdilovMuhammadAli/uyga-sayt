import { elAddButton } from "./html-elements.js";
import { elPrevBtn } from "./html-elements.js";
import { elCurrentPage } from "./html-elements.js";
import { elNextBtn } from "./html-elements.js";
import { elEditButton } from "./html-elements.js";
import {
  elContainer,
  elForm,
  elLoader,
  elTemplateCard,
  elToastContainer,
} from "./html-elements.js";
import { toast } from "./toast.js";

let editedELId = null;
let limit = 5;
let skip = 0;
let total = 0;

function ui(cars) {
  elContainer.innerHTML = "";
  cars.forEach((element) => {
    const clone = elTemplateCard.cloneNode(true).content;
    const elTitle = clone.querySelector("h2");
    const elDescription = clone.querySelector("p");
    const elDeleteButton = clone.querySelector(".delete-js");
    const elEditButton = clone.querySelector(".edit-js");

    // Content
    elTitle.innerText = element.name;
    elDescription.innerText = element.description;
    elDeleteButton.id = element.id;
    elEditButton.id = element.id;

    elContainer.appendChild(clone);
  });
}

function init() {
  elLoader.style.display = "block";
  fetch(`https://json-api.uz/api/project/fn43/cars?limit=${limit}&skip=${skip}`)
    .then((res) => {
      return res.json();
    })
    .then((res) => {
      ui(res.data);
      if (total === 0) {
        total = res.total;
      }
    })
    .catch(() => {
      alert("Xotolik bor");
    })
    .finally(() => {
      elLoader.style.display = "none";
    });
}
function deleteCars(id) {
  fetch(`https://json-api.uz/api/project/fn43/cars/${id}`, {
    method: "DELETE",
  })
    .then((res) => {
      return res.text;
    })
    .then((res) => {
      // ui(res.data);
      toast(res);
      elContainer.innerHTML = "";
      init();
    });
  // .catch(() => {})
  // .finally(() => {
  //   elLoader.style.display = "none";
  // });
}
function addCars(car) {
  fetch("https://json-api.uz/api/project/fn43/cars", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(car),
  })
    .then((res) => {
      return res.json();
    })
    .then((res) => {
      elContainer.innerHTML = "";
      init();
    });
}
init();

elForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(elForm);
  const result = {};
  formData.forEach((value, key) => {
    console.log(key, value);
    result[key] = value;
  });
  if (e.submitter.id === "addButton") {
    addCars(result);
  } else {
    result.id = editedELId;
    editCars(result);
  }
});
function editCars(car) {
  fetch(`https://json-api.uz/api/project/fn43/cars/${car.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(car),
  }).then(() => {
    init();
    editedELId = null;
  });
}

elContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-js")) {
    if (confirm("Ochirasmi?qolis teymadimi?")) {
      e.target.innerHTML = "Loading...";
      deleteCars(e.target.id);
    }
  }
  if (e.target.classList.contains("edit-js")) {
    e.target.innerHTML = "Loading...";
    editedELId = e.target.id;
    elAddButton.style.display = "none";
    elEditButton.style.display = "block";
    fetch(`https://json-api.uz/api/project/fn43/cars/${e.target.id}`)
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        elForm.name.value = res.name;
        elForm.description.value = res.description;
      })
      .catch(() => {
        alert("Xotolik bor");
      })
      .finally(() => {
        e.target.innerHTML = "Edit";
      });
  }
});

const loginForm = document.getElementById("loginForm");
const loginSection = document.getElementById("loginSection");
const mainContent = document.getElementById("mainContent");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "admin" && password === "1234") {
    loginSection.style.display = "none";
    mainContent.style.display = "block";
  } else {
    alert("natog'ri!");
  }
});
elPrevBtn.addEventListener("click", () => {
  if (skip > 0) {
    skip = skip - limit;
    elCurrentPage.innerText = skip / limit;
    init();
  }
});
elNextBtn.addEventListener("click", () => {
  skip = skip + limit;
  elCurrentPage.innerText = skip / limit;
  init();
});
