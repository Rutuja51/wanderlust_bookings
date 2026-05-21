// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()


// Tax-toggle Functionality on Lisitng page
    let texSwitch = document.getElementById("switchCheckDefault");
    texSwitch.addEventListener("click",()=>{
        let ele = document.getElementsByClassName("tax-info")
        for(info of ele){
            if(info.style.display != "inline"){
                info.style.display="inline";
            }
            else{
                info.style.display="none";
            } 
        }
    })
  