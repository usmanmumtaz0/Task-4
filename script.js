const toggleBtn = document.getElementById('theme-toggle');
const icon = toggleBtn.querySelector('i');

function setMode(isDark) {
    document.body.classList.toggle('dark', isDark);
    icon.className = isDark ? 'ri-moon-clear-line' : 'ri-sun-line';
    localStorage.setItem('blog-theme', isDark ? 'dark' : 'light');
}

// Initial theme load
const savedTheme = localStorage.getItem('blog-theme');
setMode(savedTheme === 'dark');

toggleBtn.addEventListener('click', () => {
    setMode(!document.body.classList.contains('dark'));
});

// Subscribe form interaction
document.querySelector('.subscribe-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for subscribing! You\'ll receive updates when new posts are published.');
});