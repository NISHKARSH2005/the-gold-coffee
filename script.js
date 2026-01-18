const btn = document.querySelector(".button")

btn.addEventListener("click", () => {
    // alert("Button clicked!")
    btn.innerText = "CLicked!"
    btn.style.color = "#F5F5F5"
    btn.style.backgroundColor = "#D4AF37"
    btn.style.borderRadius = "0px 40px 0px 40px"
    setTimeout(() => {
        btn.innerText = "OREDER NOW"
        btn.style.color = "#121212"
        btn.style.backgroundColor = "#F5F5F5"
        btn.style.borderRadius = "40px 0px 40px 0px"
    } , 2000)
})


