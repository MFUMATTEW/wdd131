const currentyear = document.querySelector("#currentyear")
const today = new Date();
currentyear.innerHTML = `<span class="highlight">${today.getFullYear()}</span>`;
document.getElementById("lastModified").innerHTML = `last modified: <span class ="highlight">${document.lastModified}</span>`;

const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0
    }
];

const select = document.querySelector("#pname");

if (select) {
    products.forEach(product => {
        const option = document.createElement("option");

        option.value = product.id;
        option.textContent = product.name;

        select.appendChild(option);
    });
}

const reviewsDisplay = document.querySelector(".reviews");


if (reviewsDisplay) {

    let numReviews = Number(window.localStorage.getItem("numReviews-ls")) || 0;

    if (numReviews !== 0) {
        reviewsDisplay.textContent = numReviews;
    } else {
        reviewsDisplay.textContent = `We are looking forward to your next review. Thank you!`
    }

    numReviews++;

    localStorage.setItem("numReviews-ls", numReviews);

}