export function contactpage(){
     var content=document.querySelector("#content");
   content.innerHTML="";
    const title = document.createElement("h1");
    title.textContent = "Contact Us";


    const name = document.createElement("h2");
    name.textContent = "My Restaurant";


    const address = document.createElement("p");
    address.textContent = "📍 Address: Beirut, Lebanon";


    const phone = document.createElement("p");
    phone.textContent = "📞 Phone: +961 70 123 456";


    const email = document.createElement("p");
    email.textContent = "📧 Email: myrestaurant@gmail.com";


    const hours = document.createElement("p");
    hours.textContent = "🕒 Opening Hours: 10 AM - 11 PM";


    content.appendChild(title);
    content.appendChild(name);
    content.appendChild(address);
    content.appendChild(phone);
    content.appendChild(email);
    content.appendChild(hours);
    content.computedStyleMap.color="black";
}