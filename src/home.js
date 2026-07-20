import burger from "./burg.png";

export function homeskeleton(){

   var di=document.querySelector("#content");
   di.innerHTML="";
   const h=document.createElement("h1");
   h.style.color="yellow";
   h.textContent="Our delicious burger";
   const image =document.createElement("img");
   image.src=burger;
   di.appendChild(h);
   di.appendChild(image);

}