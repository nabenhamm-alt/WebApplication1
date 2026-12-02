function validate() {
    var fname = fNameOk();//בדיקת שם פרטי
    var lname = lNameOk();//בדיקת שם משפחה
    var email = emailOk()//בדיקת אימייל
    var password = passwordOk(); //בדיקת סיסמה
    var confirmPassword = confirmPasswordOk(); //בדיקת אימות סיסמה
    var phone = phoneOk(); //בדיקת טלפון

    var result = fname && lname && email && password && confirmPassword && phone;

    return false;
}

function ResetError(controlName) {
    var control = document.getElementById(controlName);
    var errorcontrol = document.getElementById(controlName + "_error");

    //איפוס
    errorControl.innerHTML = "";
    control.style.borderColor = "";


}

function fNameOk() {

    var fname = document.getElementById("fName");
    var fnameError = document.getElementById("fName_error");

    //איפוס
    ResetError("fName");

    if (fname.value.length == 0) {
        fnameError.innerHTML = "חסר שם פרטי!";
        fname.style.borderColor = "Red";
        return false;
    }

    return true;
}

function lNameOk() {

    var lname = document.getElementById("lName");
    var lnameError = document.getElementById("lName_error");

    //איפוס
    lnameError.innerHTML = "";
    lname.style.borderColor = "";

    if (lname.value.length == 0) {
        lnameError.innerHTML = "חסר שם משפחה!";
        lname.style.borderColor = "Red";
        return false;
    }

    return true;
}

function emailOk() {

    var email = document.getElementById("uEmail");
    var emailError = document.getElementById("email_error");

    //איפוס
    emailError.innerHTML = "";
    email.style.borderColor = "";

    if (email.value.length == 0) {
        emailError.innerHTML = "חסר אימייל!";
        email.style.borderColor = "Red";
        return false;
    }

    return true;
}

function passwordOk() {

    var password = document.getElementById("uPass");
    var passwordError = document.getElementById("password_error");

    //איפוס
    passwordError.innerHTML = "";
    password.style.borderColor = "";

    if (password.value.length == 0) {
        passwordError.innerHTML = "חסרה סיסמה";
        password.style.borderColor = "Red";
        return false;
    }

    return true;
}

function confirmPasswordOk() {

    var confirmPassword = document.getElementById("confirmPassword");
    var password = document.getElementById("uPass");

    if (confirmPassword.value.length == 0) {
        alert("חסר אימות סיסמה!");
        confirmPassword.style.borderColor = "Red";
        return false;
    }

    if (confirmPassword.value != password.value) {
        alert("הסיסמאות אינן תואמות!");
        confirmPassword.style.borderColor = "Red";
        return false;
    }

    return true;
}

function phoneOk() {

    var phone = document.getElementById("uMobile");
    var phoneError = document.getElementById("phone_error");

    //איפוס
    phoneError.innerHTML = "";
    phone.style.borderColor = "";

    if (phone.value.length == 0) {
        phoneError.innerHTML = "חסר טלפון!";
        phone.style.borderColor = "Red";
        return false;
    }

    if (phone.value.length != 7) {
        phoneError.innerHTML = "חסר ספרות!";
        phone.style.borderColor = "Red";
        return false;
    }

    return true;
}