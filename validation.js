const form = document.getElementById('regForm');
const fullName = document.getElementById("fullName");
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const message = document.getElementById('message');
const submit = document.getElementById('submitbtn');
const nameFeedback = document.getElementById('nameFeedback');
const emailFeedback = document.getElementById('emailFeedback');
const passwordFeedback = document.getElementById('passwordFeedback');
form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (password.value === confirmPassword.value) {
        message.textContent = 'Passwords match!';
        message.style.color = 'Green';
        message.className = 'success';
    } else {
        message.textContent = 'Passwords do not match. Please try again.';
        message.style.color = 'Red';
        message.className = 'error';
    }

    function showFeedback(element, message, isValid) {
        element.textContent = message;
        element.className = isValid ? 'success' : 'error';
    }

    if (fullName.value.trim().length < 3) {
        showFeedback(nameFeedback, 'Name must be at least 3 characters long.', false);
        document.getElementById('nameFeedback').style.color ='red'
    } else { 
        showFeedback(nameFeedback, 'Looks good!' , true);
        document.getElementById('nameFeedback').style.color ='Green';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        showFeedback(emailFeedback, 'Please provide a valid email.', false);
         document.getElementById('emailFeedback').style.color ='red';
    } else {
        showFeedback(emailFeedback, 'Valid email!', true);
                 document.getElementById('emailFeedback').style.color ='green';
    }

    if (password.value.trim().length < 6) {
        showFeedback(passwordFeedback, 'Password must be atleast 6 characters long.', false);
        document.getElementById('passwordFeedback').style.color = 'red'
    } else {
        showFeedback(passwordFeedback, 'Strong Password!', true);
        document.getElementById('passwordFeedback').style.color ='green'
    }
});

form.addEventListener('submit', (event) => {
    const nameFeedback = document.getElementById('nameFeedback');
    const emailFeedback = document.getElementById('emailFeedback');
    const passwordFeedback = document.getElementById('passwordFeedback');

    if (
        nameFeedback.className === 'error' ||
        emailFeedback.className === 'error' ||
        passwordFeedback.className === 'error'
    ) {
        event.preventDefault();
        alert('please fix the errors before submitting the form.');
    }
    
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('passwordError').textContent = '';

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  let isValid = true;

  if( fullName === ''){
    document.getElementById('nameError').textContent = 'Name is required.';
        document.getElementById('nameError').style.color ='red' 
    isValid = false;
  }

     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
     if (email === ''){
        document.getElementById('emailError').textContent = 'Email is required.';
        document.getElementById('emailError').style.color ='red'
        isValid = false;
     }else if (!emailRegex.test(email)){
        document.getElementById('emailError').textContent = 'Invalid email Format.';
                document.getElementById('emailError').style.color ='red';
        isValid = false;
     }

     const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[%&?_#=-])[A-Za-z\d%&?_#=-]{8,}$/;
     if(password === ''){
        document.getElementById('passwordError').textContent = 'password is required';
         document.getElementById('passwordError').style.color ='red';
        isValid =false;
     }else if (passwordRegex.length < 8){
       document.getElementById('passwordError').textContent = 'password must be at least 6 characters long.';
        document.getElementById('passwordError').style.color = 'red';
        isValid = false;
     }


     if (isValid){
        alert('Form submitted successfully!');
     }
});


