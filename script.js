let btn = document.getElementById("btn");


let pref = localStorage.getItem("dark") === "true";
btn.innerText = pref ? "Light Mode" : "Dark Mode";

btn.addEventListener("click", () => {

    
    let pref = localStorage.getItem("dark") === "true";

    let newPref = !pref;

    localStorage.setItem("dark", newPref);

    // update button text
    btn.innerText = newPref ? "Light Mode" : "Dark Mode";
});