//handle get message on index.html

window.addEventListener("DOMContentLoaded"), function() {
    const params = new URL (window.location.href).searchParams;
    const message = params.get("message");
    if (message) {
    // append message as aparagraph to the second instance of .figure-section
    let section2 = document.getElementsByClassName(figure-section)[1];
    let newP = document.createElement('p');
    newP.style.color = '#pink';
    newP.innerHtml = message;
    section2.appendChild(newP);

    }
}
