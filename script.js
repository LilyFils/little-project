
// КНОПКА "НЕТ" УБЕГАЕТ
const noButton = document.getElementById('no-button');

if (noButton) {
    noButton.addEventListener('mouseenter', () => {
        // делаем её плавающей ТОЛЬКО в момент убегания
        noButton.style.position = 'fixed';

        const x = Math.random() * (window.innerWidth - noButton.offsetWidth - 20);
        const y = Math.random() * (window.innerHeight - noButton.offsetHeight - 20);

        noButton.style.left = `${x}px`;
        noButton.style.top = `${y}px`;
    });
}