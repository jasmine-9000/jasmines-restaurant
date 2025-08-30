
async function addNavBarToDOM(el) {
    if(el === undefined || el === null) {
        console.error("Could not find navbar parent element.")
        return;
    }
    const url = "nav-menu.html";
    const response = await fetch(url);
    const result = await response.text()
    console.log(result)
    el.innerHTML = result
    // const xhr = new XMLHttpRequest();
    // console.log('meow')
    // xhr.open('GET', "nav-menu.html");
    // xhr.addEventListener("load", () => {
    //     // if(this.readyState !== 4) return;
    //     // if(this.status !== 200) {
    //     //     console.error("Could not load navbar.")
    //     //     console.error(`Error code: ${this.status}`)
    //     //     return;
    //     // };
    //     console.log(this)
    //     console.log(this.status)
    //     console.log(this.responseText)
    //     el.innerHTML = this.responseText;
    // })
    // xhr.onerror = () => {
    //     alert(`Network error`)
    // }
    // xhr.send()
}
console.log(document.getElementById('main-menu'))
addNavBarToDOM(document.getElementById('main-menu'));
window.onload = () => {
    const hamburgerButton = document.querySelector('#hamburger-button');
    const topbar = document.querySelector('#hamburger-button-topbar')
    const midbar = document.querySelector('#hamburger-button-middlebar')
    const bottombar = document.querySelector('#hamburger-button-bottombar')
    const navlinks= document.querySelector('#nav-links')
    hamburgerButton.addEventListener('click', (e) => {
        e.preventDefault()
        midbar.classList.toggle('closed')
        topbar.classList.toggle('rotatedown')
        bottombar.classList.toggle('rotateup')
        navlinks.classList.toggle('open')
    })
}