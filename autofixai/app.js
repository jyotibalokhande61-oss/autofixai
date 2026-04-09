function login(user) {
    let x = 10; // unused variable

    if (user.name) {
        console.log("Welcome " + user.name);
    }

    console.log(user.email.toLowerCase()); // error if email null
}

login({name: "John"});