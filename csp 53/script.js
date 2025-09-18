// script.js
const navItems=document.querySelectorAll('.nav-item');
navItems.forEach(item=>{
item.addEventListener('click',()=>{
navItems.forEach(x=>x.classList.remove('active'));
item.classList.add('active');
const viewId='view-'+item.dataset.view;
document.querySelectorAll('.view').forEach(v=>v.style.display='none');
document.getElementById(viewId).style.display='block';
});
});


let session=null;
function login(user){session=user;document.getElementById('userBadge').textContent=user.name;document.getElementById('logoutBtn').style.display='inline-block'}
document.getElementById('logoutBtn').addEventListener('click',()=>{session=null;document.getElementById('userBadge').textContent='Not logged in';document.getElementById('logoutBtn').style.display='none'});