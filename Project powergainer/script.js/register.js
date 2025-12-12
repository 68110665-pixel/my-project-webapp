const form = document.querySelector('form');

form.addEventListener('submit', function(event) {
    const password = document.getElementById('psw').value;
    const repeatPassword = document.getElementById('psw-repeat').value;

    if (password !== repeatPassword) {
        alert('รหัสผ่านไม่ตรงกัน!');
        event.preventDefault(); // ป้องกันการ submit
    }
});
