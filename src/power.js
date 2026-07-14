
import loadHome from "./home";
import loadContact from "./contact";
import loadMenu from "./menu";
import loadLocation from "./location";
import "./styles.css";

loadHome();

function clearPage() {

    const content = document.querySelector("#content");

    if (content) {

        content.remove();

    }

}

const contactButton = document.querySelector("#contact");
const locationButton = document.querySelector("#location");
const menuButton = document.querySelector("#menu");

const mainButton = document.querySelector("#logo");

contactButton.addEventListener("click", () => {
 clearPage();
 loadContact();
})

mainButton.addEventListener("click", () => {
 clearPage();
 loadHome();
})

locationButton.addEventListener("click", () => {
    clearPage();
    loadLocation();
})

menuButton.addEventListener("click", () => {
    clearPage();
    loadMenu();
})