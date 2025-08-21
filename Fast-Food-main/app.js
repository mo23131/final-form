
/* Utilities */
function $(sel, root=document){ return root.querySelector(sel); }
function $all(sel, root=document){ return Array.from(root.querySelectorAll(sel)); }

/* Navbar active link */
function setActive(name){
  $all('.navlinks a').forEach(a => {
    a.classList.toggle('active', a.textContent.trim() === name);
  });
  // Show logged state
  const user = getCurrentUser();
  if (user){
    // inject user pill
    const nav = $('.navlinks');
    if (!$('#userPill')){
      const span = document.createElement('span');
      span.id = 'userPill';
      span.style.marginLeft = '.5rem';
      span.textContent = 'Hi, ' + user.name.split(' ')[0];
      nav.appendChild(span);
      const logout = document.createElement('a');
      logout.href = '#';
      logout.textContent = 'Logout';
      logout.onclick = (e)=>{ e.preventDefault(); logoutUser(); };
      nav.appendChild(logout);
    }
  }
}

/* Auth (localStorage demo only) */
function getUsers(){ return JSON.parse(localStorage.getItem('users')||'[]'); }
function setUsers(u){ localStorage.setItem('users', JSON.stringify(u)); }
function getCurrentUser(){ return JSON.parse(localStorage.getItem('currentUser')||'null'); }
function setCurrentUser(u){ localStorage.setItem('currentUser', JSON.stringify(u)); }
function logoutUser(){ localStorage.removeItem('currentUser'); location.href='index.html'; }

function initSignup(){
  const form = document.getElementById('signupForm');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = $('#name').value.trim();
    const email = $('#email').value.trim().toLowerCase();
    const password = $('#password').value;
    const confirm = $('#confirm').value;

    // Validation
    let ok = true;
    const emailRe = /^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/;
    const passRe = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;
    const setErr = (id,msg)=>{ $(`[data-error="${id}"]`).textContent = msg||''; };

    setErr('name',''); setErr('email',''); setErr('password',''); setErr('confirm','');

    if(name.length < 3){ setErr('name','Name must be at least 3 characters'); ok=false; }
    if(!emailRe.test(email)){ setErr('email','Please enter a valid email'); ok=false; }
    if(!passRe.test(password)){ setErr('password','Password must be 6+ chars and include letters & numbers'); ok=false; }
    if(password !== confirm){ setErr('confirm','Passwords do not match'); ok=false; }

    const users = getUsers();
    if(users.find(u=>u.email===email)){ setErr('email','Email already registered'); ok=false; }

    if(!ok) return;

    users.push({ name, email, password });
    setUsers(users);
    $('#signupSuccess').hidden = false;
    setTimeout(()=> location.href='login.html', 1200);
  });
}

function initLogin(){
  const form = document.getElementById('loginForm');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const email = $('#loginEmail').value.trim().toLowerCase();
    const password = $('#loginPassword').value;

    const setErr = (id,msg)=>{ $(`[data-error="${id}"]`).textContent = msg||''; };
    setErr('loginEmail',''); setErr('loginPassword','');

    const users = getUsers();
    const found = users.find(u=>u.email===email && u.password===password);
    if(!found){
      setErr('loginPassword','Wrong email or password');
      return;
    }
    setCurrentUser({ name: found.name, email: found.email });
    $('#loginSuccess').hidden = false;
    setTimeout(()=> location.href='index.html', 900);
  });
}

/* Feedback (local demo) */
function getFeedbacks(){ return JSON.parse(localStorage.getItem('feedbacks')||'[]'); }
function setFeedbacks(x){ localStorage.setItem('feedbacks', JSON.stringify(x)); }

function initFeedback(){
  const form = document.getElementById('feedbackForm');
  const list = document.getElementById('feedbackList');
  const render = ()=>{
    const data = getFeedbacks().slice().reverse();
    list.innerHTML = data.map(f => `<article class="card"><div class="body">
      <strong>${f.name}</strong>
      <span class="muted">${f.email}</span>
      <p>${f.message}</p>
    </div></article>`).join('') || '<p class="muted">No feedback yet.</p>';
  };
  render();

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = $('#fbName').value.trim();
    const email = $('#fbEmail').value.trim();
    const message = $('#fbMessage').value.trim();

    const setErr = (id,msg)=>{ $(`[data-error="${id}"]`).textContent = msg||''; };
    const emailRe = /^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/;
    let ok = true;
    setErr('fbName',''); setErr('fbEmail',''); setErr('fbMessage','');
    if(name.length < 2){ setErr('fbName','Please enter your name'); ok=false; }
    if(!emailRe.test(email)){ setErr('fbEmail','Valid email required'); ok=false; }
    if(message.length < 5){ setErr('fbMessage','Please enter a longer message'); ok=false; }
    if(!ok) return;

    const arr = getFeedbacks();
    arr.push({ name, email, message, at: Date.now() });
    setFeedbacks(arr);
    $('#feedbackSuccess').hidden = false;
    form.reset();
    render();
  });
}

/* Export some helpers for inline calls */
window.setActive = setActive;
window.initSlider = initSlider;
window.renderPopular = renderPopular;
window.renderMenu = renderMenu;
window.initSignup = initSignup;
window.initLogin = initLogin;
window.initFeedback = initFeedback;
window.addToCart = addToCart;

function initAdmin(){
  const user = getCurrentUser();
  if(!user){
    alert('You must be logged in as Admin to view this page.');
    location.href = 'login.html';
    return;
  }
  // For demo, everyone logged in is Admin
  const fbList = document.getElementById('adminFeedbackList');
  const menuList = document.getElementById('adminMenuList');
  const fbs = getFeedbacks().slice().reverse();
  fbList.innerHTML = fbs.map(f => `<article class="card"><div class="body">
    <strong>${f.name}</strong>
    <span class="muted">${f.email}</span>
    <p>${f.message}</p>
  </div></article>`).join('') || '<p class="muted">No feedback available.</p>';

  menuList.innerHTML = MENU.map(m => `<article class="card"><img src="${m.img}" alt="${m.name}"><div class="body">
    <strong>${m.name}</strong>
    <span class="muted">${m.desc}</span>
    <div class="price">$${m.price.toFixed(2)}</div>
  </div></article>`).join('');
}
window.initAdmin = initAdmin;
