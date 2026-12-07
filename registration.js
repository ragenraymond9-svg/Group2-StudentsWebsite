const form = document.querySelector('form');
const input = document.querySelector('input');
const error = document.querySelector('.error-hidden');

const submitForm = ()=>{
    if(!input.value){
        error.className = 'error';
        return false;
    }
}

form.addEventListener('submit', (event)=>{
    event.preventDefault();
    submitForm();
});