const form = document.querySelector('form');
const firstNameField = document.getElementById('fname');
function validateField(field) {
    if(!field.validity.valid) {
        console.error('field is invalid.')
        return false;
    }
    console.log('field is valid')
    return true;
}
form.addEventListener('submit', function(e) {
    e.preventDefault()
})