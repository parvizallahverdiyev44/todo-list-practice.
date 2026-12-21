const button = document.querySelector(".btn");
const listGroup = document.querySelector(".links");
const input = document.querySelector(".input-border");
const items = document.querySelectorAll(".link");

for (const item of items) {
  item.addEventListener("click", function (event) {
    const ulChildren = event.target.parentElement.parentElement.children;
    for (const divs of ulChildren) {
      divs.children[0].classList.remove("active");
    }
    event.target.classList.add("active");
    console.log(ulChildren);
  });
}

const deleteOperation = function () {
  const delBtn = document.querySelectorAll(".delete-btn");
  for (const del of delBtn) {
    // console.log(del);

    del.addEventListener("click", function (event) {
      console.log(event.target);

      event.target.parentElement.remove();
    });
  }
};

const addItem = function () {
  if (input.value === "") {
    return;
  }

  listGroup.innerHTML += `

  <div class="delete-element">

        <li class="link">${input.value}</li>
        <button class="delete-btn">delete</button>
  </div>
    `;

  input.value = "";
  deleteOperation();
};

button.addEventListener("click", addItem);
deleteOperation();
