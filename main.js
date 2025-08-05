const createBalloonBtn = document.getElementById('createBalloonBtn');

createBalloonBtn.addEventListener('click', () => {
    const balloon = document.createElement('div');
    balloon.classList.add('balloon');

    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    balloon.style.backgroundColor = randomColor;

    const randomLeft = Math.random() * (window.innerWidth - 40);
    balloon.style.left = `${randomLeft}px`;

    document.body.appendChild(balloon);

    balloon.addEventListener('animationend', () => {
        balloon.remove();
    });
});