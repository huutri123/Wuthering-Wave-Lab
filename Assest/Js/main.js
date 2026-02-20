/*
          NOTE
Add

==========
Edit
20/02/2026 -> line 75

=========
Remove/Delete

*/


// ANCHOR Set width of title and other to account width
const title = document.querySelector('.js-title');
const other = document.querySelector('.js-other');

var titleWidth = title.offsetWidth;
other.style.width = titleWidth + 'px';


// ANCHOR Set width of date time and notification to account width
const account = document.querySelector('.js-account');
const dateTime = document.querySelector('.js-date-time');
const notification = document.querySelector('.js-notification');

var accountWidth = account.offsetWidth;
// dateTime.style.width = accountWidth + 'px';
notification.style.width = accountWidth + 'px';
// FIXME: Account width is not correct when change account, need to add event listener for change account and update the width of date time and notification.

// window.addEventListener('resize', function() {
//   accountWidth = account.offsetWidth;
//   dateTime.style.width = accountWidth + 'px';
//   notification.style.width = accountWidth + 'px';
// });


function padZero(num) {
    return num < 10 ? '0' + num : num;
}
// ANCHOR Update date time every second
function updateDateTime() {
    const date = new Date();
    const dateString = date.toLocaleDateString();
    const timeString = date.toLocaleTimeString();
    // console.log(dateString, timeString);
    dateTime.querySelector('div').innerHTML = `<span>${dateString}</span><br><span>${timeString}</span>`;

    const day = padZero(date.getDate());
    const month = padZero(date.getMonth() + 1);
    const year = date.getFullYear();

    const hours = padZero(date.getHours());
    const minutes = padZero(date.getMinutes());
    const seconds = padZero(date.getSeconds());

    dateTime.querySelector('div').innerHTML = `<span>${day}/${month}/${year}<br></span><span>${hours}:${minutes}:${seconds}</span>`;

}
setInterval(updateDateTime, 1000);

// ANCHOR Change theme
const themeToggle = document.querySelector('.fa-moon');
themeToggle.addEventListener('click', function() {
    const darkMode = document.documentElement.classList.toggle('dark');
    document.documentElement.classList.toggle('light');
    themeToggle.classList.toggle('fa-moon');
    themeToggle.classList.toggle('fa-sun');

    document.body.style.setProperty('--opacity', darkMode ? "0.5" : "1");
});

// Add || 20/02/2026 || Add event listener click for user to turn on/off subnavUser
// ANCHOR Show subnav User
const user = document.querySelector('.fa-user');
const subnavUser = document.querySelector('.js-subnav-user');

user.addEventListener('click', function (e) {
    subnavUser.classList.toggle('open');
});

document.addEventListener('click', function (e) {
    if (!user.contains(e.target) && !subnavUser.contains(e.target)) {
        subnavUser.classList.remove('open');
    }
});








