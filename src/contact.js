
export default function loadContact() {

    

    const hero = document.querySelector("#hero");

    /* Initial design layout ( simple two columns ) */

    const content = document.createElement("div");
    content.id = "content";
    content.style.display = "grid";
    hero.appendChild(content);


    /* Creating the contact enquiry form */


    const formContainer = document.createElement("div");
    formContainer.id = "formContainer";
    formContainer.style.display = "flex";
    formContainer.style.height = "100vh";
    formContainer.style.justifyContent = "center";
    formContainer.style.alignItems = "center";
    
    content.appendChild(formContainer);

     const form = document.createElement("form");
    form.id = "form";
    form.classList.add("formInner");
    form.style.display = "grid";
    form.style.gridTemplateColumns = "1fr 1fr";
    form.style.gap = "20px";
    form.style.width = "420px";
    form.style.padding = "25px"
    form.style.borderRadius = "10px" ;
    formContainer.appendChild(form);

    /* Creating the form itself & automating the label creation */

    function createFloatingInput(type, id, labelText) {

        // Create the label wrapper
    
        const label = document.createElement("label");
    
        // Create the input
    
        const input = document.createElement("input");
        input.type = type;
        input.id = id;
        input.name = id;
        input.placeholder = " "; // Required for :placeholder-shown
        input.required = true;
        input.classList.add('input-item')
    
        // Create the floating text
    
        const span = document.createElement("span");
        span.textContent = labelText;
    
        // Assemble everything
    
        label.append(input, span);
        return label;
    
    }

    const contactPrompt = document.createElement("h1");
    contactPrompt.textContent = "Get in touch!";
    contactPrompt.id = "contactPrompt";
    form.appendChild(contactPrompt);

    form.appendChild(

        createFloatingInput(
            "text",
            "firstName",
            "First Name"
        )

    );

   form.appendChild(

        createFloatingInput(
            "text",
            "lastName",
            "Last Name"
        )
        
    );

    form.appendChild(

        createFloatingInput(
            "email",
            "email",
            "Email"
        )
        
    );

    form.appendChild(

        createFloatingInput(
            "tel",
            "phone",
            "Phone Number"
        )
        
    );

    function createFloatingTextarea(id, labelText) {

        const label = document.createElement("label");
        label.id = id; // Optional if you want to style the label with CSS
        const textarea = document.createElement("textarea");
        textarea.id = id;
        textarea.name = id;
        textarea.placeholder = " ";   // Important!
        textarea.required = true;
        const span = document.createElement("span");
        textarea.classList.add('input-item');
        span.textContent = labelText;
        label.append(textarea, span);
        return label;
    
    }

    form.appendChild(

        createFloatingTextarea(
            "enquiry",
            "Your Enquiry"
    
        )
    
    );

    const submit = document.createElement("button");
    submit.id = ("submitButton");
    submit.textContent = "Submit";
    form.appendChild(submit);
    submit.classList.add('submit-item');
     /* Creating the review quotation */



}

