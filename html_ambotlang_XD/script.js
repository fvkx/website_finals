
    //submittedformdata.html
    //administratorPage.html
    // Read URL parameters
    let params = new URLSearchParams(window.location.search);

    // Get specific values
    let email = params.get("Email");
    let lastname = params.get("lastname");
    
    // Display result
    if (email || lastname) {
      document.getElementById("response").innerText =
        "The server has processed your input and returned this answer. " +
        "Email: " + email + " | Lastname: " + lastname;
    }

    document.getElementById("showdate").addEventListener("click", function(event) {
      document.getElementById("showdate").innerHTML = new Date();
    });