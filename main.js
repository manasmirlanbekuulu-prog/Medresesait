const API = '';

async function fetchCourses(){
  const res = await fetch('/api/courses');
  const data = await res.json();
  const list = document.getElementById('courses-list');
  list.innerHTML = '';
  (data.courses || []).forEach(c => {
    const li = document.createElement('li');
    li.textContent = c.title + (c.price? (' — ' + c.price + ' сум') : '');
    list.appendChild(li);
  });
}

document.getElementById('show-courses').addEventListener('click', ()=>{
  document.getElementById('courses-section').style.display='block';
  document.getElementById('auth-section').style.display='none';
  document.getElementById('admin-section').style.display='none';
});
document.getElementById('show-login').addEventListener('click', ()=>{
  document.getElementById('courses-section').style.display='none';
  document.getElementById('auth-section').style.display='block';
  document.getElementById('admin-section').style.display='none';
});
document.getElementById('show-admin').addEventListener('click', ()=>{
  document.getElementById('courses-section').style.display='none';
  document.getElementById('auth-section').style.display='none';
  document.getElementById('admin-section').style.display='block';
});

document.getElementById('btn-register').addEventListener('click', async ()=>{
  const name=document.getElementById('reg-name').value;
  const email=document.getElementById('reg-email').value;
  const password=document.getElementById('reg-pass').value;
  const res = await fetch('/api/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,password})});
  const data = await res.json();
  document.getElementById('auth-msg').textContent = data.error || 'Registered';
});

let TOKEN = null;
document.getElementById('btn-login').addEventListener('click', async ()=>{
  const email=document.getElementById('login-email').value;
  const password=document.getElementById('login-pass').value;
  const res = await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
  const data = await res.json();
  if (data.token){ TOKEN = data.token; document.getElementById('auth-msg').textContent = 'Logged in'; }
  else document.getElementById('auth-msg').textContent = data.error || 'Login failed';
});

document.getElementById('btn-create-course').addEventListener('click', async ()=>{
  const title = document.getElementById('course-title').value;
  const description = document.getElementById('course-desc').value;
  const price = document.getElementById('course-price').value;
  const res = await fetch('/api/courses',{method:'POST',headers:{'Content-Type':'application/json','Authorization': 'Bearer '+(TOKEN||'')},body:JSON.stringify({title,description,price})});
  const data = await res.json();
  document.getElementById('admin-msg').textContent = data.error || 'Created';
  fetchCourses();
});

fetchCourses();
