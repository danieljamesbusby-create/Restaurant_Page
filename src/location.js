export default function loadLocation() {

    const hero = document.querySelector("#hero");

    const content = document.createElement("div");
    content.id = "content";
    content.style.display = "flex";
    content.style.flexDirection = "column"
    content.style.height = "100vh";
    hero.appendChild(content);

    const header = document.createElement("h1");
    header.id = "header";
    header.textContent = "Come and find us!";
    header.style.fontFamily = "Ogg";
    header.style.color = "white";
    header.style.fontSize = "clamp(2rem,3vw,4rem)";
    header.style.margin = "2rem 0";
    



    content.appendChild(header)

    function createGoogleMap() {

        const mapContainer = document.createElement("div");
    
        mapContainer.classList.add("map-container");
    
        const iframe = document.createElement("iframe");
    
        iframe.src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6592.602245866874!2d-0.1480369268503922!3d51.51162238174742!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876052dde53744d%3A0x8eb7c806a01352f7!2sMount%20St%2C%20London!5e0!3m2!1sen!2suk!4v1784030940131!5m2!1sen!2suk";
    
        iframe.loading = "lazy";
    
        iframe.allowFullscreen = true;
    
        iframe.referrerPolicy = "no-referrer-when-downgrade";
    
        mapContainer.appendChild(iframe);

        mapContainer.style.position = "relative";

        mapContainer.style.gridRow = "2 / 3";
        

    
        return mapContainer;
    
    }
    const contact = document.createElement("section");
 
    content.appendChild(createGoogleMap());


};