
async function addNavBarToDOM(el) {
    if(el === undefined || el === null) {
        console.error("Could not find navbar parent element.")
        return;
    }
    const url = "nav-menu.html";
    const response = await fetch(url);
    const result = await response.text()
    console.log(result)
    el.innerHTML = result;
    return result;
}

window.onload = async () => {
    const loadedNavBar = await addNavBarToDOM(document.getElementById('main-menu'))
    .then(() => {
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
        });
    })
}