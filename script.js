// Elements
const form = document.getElementById('regForm');
const fullname = document.getElementById('fullname');
const email = document.getElementById('email');
const password = document.getElementById('password');
const phone = document.getElementById('phone');
const submitBtn = document.getElementById('submitBtn');
const formResult = document.getElementById('formResult');

// helper functions
const setValid = (el, msgEl, message='')=>{
  el.classList.remove('invalid');
  el.classList.add('valid');
  msgEl.textContent = message;
  msgEl.classList.remove('error');
  msgEl.classList.add('success');
}

const setInvalid = (el, msgEl, message)=>{
  el.classList.remove('valid');
  el.classList.add('invalid');
  msgEl.textContent = message;
  msgEl.classList.remove('success');
  msgEl.classList.add('error');
}

// validators
const isNotEmpty = (value) => value.trim().length > 0;

const validateEmail = (value) => {
  // simple but solid email regex
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

const validatePassword = (value) => {
  // min 8 chars, at least one letter, one digit, one special character
  return /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^\w\s]).{8,}$/.test(value);
};

const passwordStrengthText = (value)=>{
  if(value.length >= 12 && /(?=.*\d)(?=.*[^\w\s])(?=.*[A-Z])/.test(value)) return 'Very strong';
  if(value.length >= 10) return 'Strong';
  if(value.length >= 8) return 'Weak but acceptable';
  return 'Too short';
};

const validatePhone = (value) => {
  // Indian 10 digits — adjust if needed
  return /^\d{10}$/.test(value);
};

// real-time checks
fullname.addEventListener('input', ()=>{
  const msg = document.getElementById('fullnameMsg');
  if(!isNotEmpty(fullname.value)){
    setInvalid(fullname, msg, 'Full name is required.');
  } else if(fullname.value.trim().length < 3){
    setInvalid(fullname, msg, 'Use at least 3 characters.');
  } else {
    setValid(fullname, msg, 'Looks good!');
  }
});

email.addEventListener('input', ()=>{
  const msg = document.getElementById('emailMsg');
  if(!isNotEmpty(email.value)){
    setInvalid(email, msg, 'Email is required.');
  } else if(!validateEmail(email.value)){
    setInvalid(email, msg, 'Enter a valid email address.');
  } else {
    setValid(email, msg, 'Valid email.');
  }
});

password.addEventListener('input', ()=>{
  const msg = document.getElementById('passwordMsg');
  if(!isNotEmpty(password.value)){
    setInvalid(password, msg, 'Password is required.');
    submitBtn.disabled = true;
    return;
  }
  const strength = passwordStrengthText(password.value);
  if(!validatePassword(password.value)){
    setInvalid(password, msg, 'Password must be ≥8 chars and include a number and special char. ('+strength+')');
  } else {
    setValid(password, msg, 'Good password. ('+strength+')');
  }
});

phone.addEventListener('input', ()=>{
  const msg = document.getElementById('phoneMsg');
  if(!isNotEmpty(phone.value)){
    setInvalid(phone, msg, 'Phone number required.');
  } else if(!validatePhone(phone.value)){
    setInvalid(phone, msg, 'Enter a 10-digit phone number (digits only).');
  } else {
    setValid(phone, msg, 'Valid phone number.');
  }
});

// on submit
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  formResult.textContent = '';
  formResult.style.display = 'none';

  // trigger validation logic again
  const checks = [];

  // run checks and accumulate boolean
  if(isNotEmpty(fullname.value) && fullname.value.trim().length >= 3){
    checks.push(true);
  } else { checks.push(false); }

  if(validateEmail(email.value)){ checks.push(true) } else { checks.push(false) }

  if(validatePassword(password.value)){ checks.push(true) } else { checks.push(false) }

  if(validatePhone(phone.value)){ checks.push(true) } else { checks.push(false) }

  // if any invalid, focus first invalid and show error summary
  if(checks.includes(false)){
    formResult.textContent = 'Please fix the highlighted errors and submit again.';
    formResult.style.display = 'block';
    formResult.style.backgroundColor = 'rgba(198,40,40,0.08)';
    formResult.style.color = '#c62828';
    // focus first invalid field
    const firstInvalid = document.querySelector('input.invalid');
    if(firstInvalid) firstInvalid.focus();
    return;
  }

  // success — show dynamic message
  formResult.textContent = 'Registration successful! ✅';
  formResult.style.display = 'block';
  formResult.style.backgroundColor = 'rgba(46,125,50,0.08)';
  formResult.style.color = '#2e7d32';

  // optionally clear form after a short delay
  setTimeout(()=>{
    form.reset();
    // remove visual classes & messages
    document.querySelectorAll('input').forEach(i => i.classList.remove('valid'));
    document.querySelectorAll('.msg').forEach(m => { m.textContent=''; m.className='msg'; });
  }, 1200);
});
