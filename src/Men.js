export function meme(){
    var di=document.querySelector("#content");
   di.innerHTML="";
    var b=document.createElement("div");
    const y=document.createElement("h1");
    y.textContent="Menu food";
    const r=document.createElement("p");
    r.textContent="shawarma jej";
     const ro=document.createElement("p");
    ro.textContent="5$";
    const k=document.createElement("p");
    k.textContent="shawarma la7me";
    const ko=document.createElement("p");
    ko.textContent="12$";
    const d=document.createElement("p");
    d.textContent="zinger";
     const dd=document.createElement("p");
    b.appendChild(y);
    b.appendChild(r);
    b.appendChild(ro);
    b.appendChild(k);
        b.appendChild(ko);
        b.appendChild(d);
        b.appendChild(dd);
        b.style.color="black";

di.appendChild(b);



}