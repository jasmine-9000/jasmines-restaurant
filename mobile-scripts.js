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