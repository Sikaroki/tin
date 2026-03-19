const btn = document.querySelectorAll('.btn');
const firstBtn = document.querySelector('.btn.home');

firstBtn.classList.add('active');

btn.forEach(b => {
  b.addEventListener('click', function() {
    btn.forEach(buttons => buttons.classList.remove('active'));

    this.classList.add('active')
  })
})

const searchIcon = document.querySelector('.search-icon');
const searchBar = document.querySelector('.search-bar');

searchBar.addEventListener('focus', () => {
  searchIcon.style.display = 'flex';
  searchIcon.style.animation = 'fadeIn 0.3s';
})

searchBar.addEventListener('blur', () => {
  searchIcon.style.animation = 'fadeOut 0.3s';

  searchIcon.addEventListener('animationend', removeDisplay)})

function removeDisplay() {
  searchIcon.style.display = 'none';
}