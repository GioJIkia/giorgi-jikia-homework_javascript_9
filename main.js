//1.წამოიღეთ ყველა პროდუქტი და გამოიტანეთ საიტზე ასეთი სტილით:# - Title – Category – score – click – (ეს ქლიქი არის ღილაკი და ყველა პროდუქტს ჰქონდეს თავისი ქლიქ ღილაკი). 2.კონკრეტული პროდუქტის ღილაკზე დაჭერისას ეიპიაიდან წამოიღეთ მხოლოდ ეგ კონკრეტული პროდუქტი და მისი სურათი დაემატოს პროდუქტების სიის ქვემოთ. 3.ცალკე შექმენით რაიმე ღილაკი ფილტრაციის და რომ დააჭერთ გაფილტრეთ პროდუქტების სია თქვენ რითაც გინდათ. (გინდათ ფასით, გინდათ შეფასებით ან რითაც გაგიხარდებათ. 4. შექმენით Edit ღილაკი და რომ დააჭერთ prompt-ის საშუალებით გადაეცით პროდუქტის id და put მეთოდით დაარედაქტირეთ აღნიშნული პროდუქტი, გინდათ სახელი შეუცვალეთ გინდათ ფასი.

let MyProducts = [];

//შევქმნათ ფილტრის ღილაკი
const filterBtn = document.createElement("button");
filterBtn.textContent = "filter over than 100$";
document.body.appendChild(filterBtn);

//შევქმნათ მთავარი კონტეინერი პროდუქტებისთვის
const container = document.createElement("div");
document.body.appendChild(container);

//პროდუქტების წამოღება
fetch("https://fakestoreapi.com/products")
  .then((res) => res.json())
  .then((data) => {
    MyProducts = data;
    getProducts(MyProducts);
  });

//ფუნქცია, რომელიც პასუხისმგებელია ეკრანზე გამოტანაზე
function getProducts(products) {
  container.innerHTML = "";

  products.forEach((element, index) => {
    const myDiv = document.createElement("div");
    const myP = document.createElement("p");
    const myBtn = document.createElement("button");
    const editBtn = document.createElement("button");

    myP.textContent = `${index + 1}. ${element.title} - ${element.category} - ${element.rating.rate}`;
    myBtn.textContent = "click";
    editBtn.textContent = "edit";

    myDiv.appendChild(myP);
    myDiv.appendChild(myBtn);
    myDiv.appendChild(editBtn);
    container.appendChild(myDiv);

    // დავალება 2: სურათის წამოღება ID-ით
    myBtn.addEventListener("click", () => {
      fetch(`https://fakestoreapi.com/products/${element.id}`)
        .then((res) => res.json())
        .then((data) => {
          const myImg = document.createElement("img");
          myImg.src = data.image;
          myDiv.appendChild(myImg);
        });
    });
    //დავალება 4: edit ღილაკზე დაკლიკებისას prompt-ის საშუალებით გადაეცით პროდუქტის id და put მეთოდით დაარედაქტირეთ აღნიშნული პროდუქტი,
    editBtn.addEventListener("click", () => {
      const newTitle = prompt("შეიყვანე სასურველი პროდუქტის სახელი");
      if (!newTitle) {
        alert("არ შეგიყვანია პროდუქტის სახელი");
        return;
      }
      fetch(`https://fakestoreapi.com/products/${element.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: newTitle,
        }),
      })
        .then((res) => res.json())
        .then((updatedProduct) => {
          alert("პროდუქტი დარედაქტირდა");
          console.log(updatedProduct);
        });
    });
  });
}

// დავალება 3: ფილტრაცია ფასით (100-ზე მეტი)
filterBtn.addEventListener("click", () => {
  const filtered = MyProducts.filter((item) => item.price > 100);
  getProducts(filtered);
});
