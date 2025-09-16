console.log('فایل جاوا اسکریپت ایجاد شد')

 const body = document.body;
 const themeButton = document.getElementById('themeButton')  
 const themeKey = 'user-theme'

function changeTitle() {

    console.log('اسکریپت دکمه اجرا شد')

    const titleElement = document.getElementById('main-title');

    titleElement.innerHTML = "اطلاعاتی ابتدایی درباره تکواندو"

    titleElement.style.color = "red"

}

function toggleTheme() {
    body.classList.toggle('dark-mode')
    console.log('دکمه تغییر تم اجرا شد');

    if(body.classList.contains('dark-mode')) {
        localStorage.setItem(themeKey, 'dark')
    } else{
        localStorage.setItem(themeKey, 'light')
    }
}

function applySavedTheme() {
    const saveTheme = localStorage.getItem(themeKey);
    if(saveTheme== 'dark') {
        body.classList.add('dark-mode')
    }
    else {
        body.classList.remove('dark-mode')

    }
}

applySavedTheme()

if (themeButton) {
    themeButton.addEventListener('click' , toggleTheme)
}

