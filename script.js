// heart button functionality
const heartButtons = document.getElementsByClassName("heart-button");
for (let i = 0; i < heartButtons.length; i++) {
    heartButtons[i].addEventListener("click", function (e) {
        e.preventDefault();
        document.getElementById('heart-count').innerText = parseInt(document.getElementById('heart-count').innerText) + 1;
    });
}
// copy button functionality added
const copyButtons = document.getElementsByClassName("copy-button");
for (let i = 0; i < copyButtons.length; i++) {
    copyButtons[i].addEventListener("click", function (e) {
        e.preventDefault();
        document.getElementById('copy-count').innerText = parseInt(document.getElementById('copy-count').innerText) + 1;
        const card = this.closest("div.p-8");
        const numberSpan = card.querySelector(".hotline-number");
        const number = numberSpan.innerText;
        navigator.clipboard.writeText(number)
        alert("Copied Hotline Number: " + number);
    });
}
// call button functionality added
const callButtons = document.getElementsByClassName("call-button");
for (let i = 0; i < callButtons.length; i++) {
    callButtons[i].addEventListener("click", function (e) {
        e.preventDefault();
        const coinCount = parseInt(document.getElementById('coin-count').innerText);
        if (coinCount < 20) {
            alert('insufficient coins');
        } else {
            document.getElementById('coin-count').innerText = parseInt(document.getElementById('coin-count').innerText) - 20;
            const card = this.closest("div.p-8");
            const numberSpan = card.querySelector(".hotline-number");
            const nameSpan = card.querySelector(".service-name");
            const number = numberSpan.innerText;
            const name = nameSpan.innerText;
            let now = new Date();
            let time = now.toLocaleTimeString();
            alert(`Service Name: ${name}, Hotline Number: ${number}`);
            const container = document.getElementById('previous-called-container');
            const newCard = document.createElement('div');
            newCard.classList.add('card-style')
            newCard.innerHTML = `
            <h1 class="card-style-name">${name}</h1>
            <p>${number}</p>
            <p>${time}</p>
            `
            container.appendChild(newCard)
        }
    });
}

// clear button funtionality
document.getElementById('clear-button').addEventListener('click', function (e) {
    e.preventDefault();
    const updatedContainer = document.getElementById('previous-called-container');
    updatedContainer.innerHTML = '';
})