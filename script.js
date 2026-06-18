let form = document.querySelector("form");
let inp1 = document.querySelector("#name");
let inp2 = document.querySelector("#email");
let url = document.querySelector("#img");
let cardSection = document.querySelector(".userCard-section");
let editIdx = null;

let userData = [
  {
    id: 1,
    name: "Jim Halpert",
    email: "jim@example.com",
    image:
      "https://i0.wp.com/ladygeeksmedia.com/wp-content/uploads/2021/09/Screen-Shot-2021-09-07-at-8.58.27-AM.png?ssl=1",
  },
  {
    id: 2,
    name: "Michael Scott",
    email: "michael@example.com",
    image:
      "https://media.licdn.com/dms/image/v2/D5612AQGqPGHORIsa-g/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1691871730624?e=2147483647&v=beta&t=HT4mUN4oFnzQAJ7wz1X7pDqRp38vifBP8d9SkyG7hW4",
  },
  {
    id: 3,
    name: "Dwight Schrute",
    email: "dwight@example.com",
    image:
      "https://i.insider.com/54c283caecad045c4a3f9711?width=1200&format=jpeg",
  },
];

const cards = () => {
  cardSection.innerHTML = "";
  userData.forEach((elem, index) => {
    cardSection.innerHTML += `<div class="userCard">
                <div class="userimg">
                    <img src="${elem.image}" alt="image here">
                </div>
                <div class="userdata">
                    <h2>${elem.name}</h2>
                    <p>${elem.email}</p>
                </div>
                <div class="hr"></div>
                <div class="userbtn">
                    <button onclick="editCard(${index})" class="editbtn"><span><i class="bx bx-pencil"></i></span><span>Edit</span></button>
                    <button onclick="deleteCard(${index})" class="deletebtn"><span><i class="bx bx-trash"></i></span><span>Delete</span></button>
                </div>
            </div>`;
  });
};
cards();

form.addEventListener("submit", (events) => {
  events.preventDefault();

  let name = inp1.value;
  let email = inp2.value;
  let image = url.value;

  if (name.trim() === "" || email.trim() === "" || image.trim() === "") return;

  if (editIdx !== null) {
    userData[editIdx].name = name;
    userData[editIdx].email = email;
    userData[editIdx].image = image;

    editIdx = null;

    document.querySelector(".incontainer3 button").innerHTML =
      `<span><i class="bx bx-plus"></i></span><span>Create</span>`;
  } else {
    userData.push({
      name: name,
      email: email,
      image: image,
    });
  }

  cards();

  form.reset();
});

let deleteCard = (index) => {
  userData.splice(index, 1);
  cards();
};

let editCard = (index) => {
  editIdx = index;

  inp1.value = userData[index].name;
  inp2.value = userData[index].email;
  url.value = userData[index].image;

  document.querySelector(".incontainer3 button").innerHTML =
    `<span><i class="bx bx-save"></i></span><span>Update</span>`;
};
