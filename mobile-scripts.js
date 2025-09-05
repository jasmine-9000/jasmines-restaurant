
async function addNavBarToDOM(el) {
    if(el === undefined || el === null) {
        console.error("Could not find navbar parent element.")
        return Promise.reject(new Error("Could not find parent element"));
    }
    const url = "nav-menu.html";
    const response = await fetch(url);
    const result = await response.text()
    el.innerHTML = result;
    return result;
}

async function addFooterToDOM(el) {
    if(el === undefined || el == null) {
        console.error("Could not find footer parent element.")
        return Promise.reject(new Error("Could not find parent element"))
    }
    const url = "footer.html";
    const response = await fetch(url).catch(error => {
        console.error('Network error: ', error)
        return Promise.reject(new Error(`Network error: ${error}`))
    })

    const result = await response.text();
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
    .catch(()=>{
        alert('Rejected promise: could not find navbar.')
    })

    const loadedFooter = await addFooterToDOM(document.getElementById('footer'))
}