export default function loadHome() {

    const hero = document.querySelector("#hero");

    const content = document.createElement("div");
    content.id = "content";

    const hook = document.createElement("p");
    hook.id = "hook";

    hook.textContent = "Experience refined dining";

    hero.appendChild(content);
    content.appendChild(hook);
 
};