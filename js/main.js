var MOVIGO_API = 'https://ybmg0y2bsh.c24.airoapp.ai';

function openLogin(){
  var el = document.getElementById('loginModal');
  if (el) el.classList.add('open');
}
function closeLogin(){
  var el = document.getElementById('loginModal');
  if (el) el.classList.remove('open');
}
function toggleLoginPass(btn){
  var input = document.getElementById('loginPass');
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    if (btn) btn.textContent = 'Hide';
  } else {
    input.type = 'password';
    if (btn) btn.textContent = 'Show';
  }
}
async function doLogin(){
  var userEl = document.getElementById('loginUser');
  var passEl = document.getElementById('loginPass');
  var errEl = document.getElementById('loginError');
  var btn = document.getElementById('loginSubmitBtn');
  if (!userEl || !passEl) return;
  if (errEl) errEl.style.display = 'none';
  var user = userEl.value.trim();
  var pass = passEl.value;
  if (!user || !pass) {
    if (errEl) { errEl.textContent = 'Please enter your username and password.'; errEl.style.display = 'block'; }
    return;
  }
  if (btn) { btn.disabled = true; btn.textContent = 'Logging in…'; }
  try {
    var r = await fetch(MOVIGO_API + '/api/login', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user: user, pass: pass })
    });
    if (r.ok) {
      window.location.href = MOVIGO_API + '/admin/';
      return;
    }
    if (errEl) { errEl.textContent = 'Incorrect username or password.'; errEl.style.display = 'block'; }
  } catch (e) {
    if (errEl) { errEl.textContent = 'Could not connect to the platform.'; errEl.style.display = 'block'; }
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'Log in'; }
  }
}
