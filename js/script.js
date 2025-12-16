let toggleBtn = document.getElementById('toggleBtn');
toggleBtn.addEventListener('click' , function(){
    document.body.classList.toggle('dark-mode');
    toggleBtn.innerHTML =  document.body.classList.contains('dark-mode')?
    `<i class="fa-solid fa-sun fs-3 text-warning mx-3"></i>`:
    `<i class="fa-solid fa-moon fs-3 text-warning mx-3"></i>`
});

let form = document.getElementById('formContact');
let box = document.getElementById('alertMassege');
form.addEventListener('submit',function(e) {
    e.preventDefault();
    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let message = document.getElementById('message').value;

    if (name === '' || email === '' || message==='') {
        box.innerHTML =` <div class="alert alert-danger alert-dismissible fade show" role="alert">
  Please fill all fields.
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>`
return;
    }
    if (email.indexOf('@')=== -1 || email.indexOf('.')=== -1) {
        box.innerHTML =` <div class="alert alert-danger alert-dismissible fade show" role="alert">
  Please Enter valid Email.
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>`
return;
    }
        box.innerHTML =` <div class="alert alert-success alert-dismissible fade show" role="alert">
  From Submitted successfully!
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>`
form.reset();
})                                                                  