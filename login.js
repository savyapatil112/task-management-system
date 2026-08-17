function login(event) {

    event.preventDefault();


    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;


    const errorMessage =
        document.getElementById("errorMessage");


    /*
        Demo Login Details

        Username: admin
        Password: 12345
    */


    if (
        username === "sakshi" &&
        password === "12345"
    ) {

        localStorage.setItem(
            "loggedIn",
            "true"
        );

        localStorage.setItem(
            "username",
            username
        );


        window.location.href =
            "index.html";

    }

    else {

        errorMessage.textContent =
            "Invalid username or password.";

    }

}