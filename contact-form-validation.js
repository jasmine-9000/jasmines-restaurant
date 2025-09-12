const form = document.querySelector('form');

function validateField(field) {
    const errorEl = field.parentElement.querySelector('.error-message');
    if(!field.validity.valid) {
        console.error('field is invalid.')
        errorEl.textContent = "This field is required";
        return false;
    }
    console.log('field is valid')
    return true;
}
form.addEventListener('submit', function(e) {
    e.preventDefault()

    let isValid = true;
    const fields = form.querySelectorAll('input', 'textarea');
    [...fields].forEach(field => {
        console.log(`Checking ${field.name}...`)
        if(!validateField(field)) {
            isValid = false;
        }
    })

    if(isValid) {
        console.log('submitting...');
    } else { 
        console.error('error in form')
    }
})