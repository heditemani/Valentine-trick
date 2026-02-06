function nextPage() {
    document.getElementById('main-card').style.display = 'none';
    document.getElementById('success-page').style.display = 'block';
}

function moveButton() {
    const noButton = document.getElementById('noButton');
    

    const x = Math.random() * (window.innerWidth - noButton.offsetWidth);
    const y = Math.random() * (window.innerHeight - noButton.offsetHeight);
    
    noButton.style.position = 'fixed';
    noButton.style.left = `${x}px`;
    noButton.style.top = `${y}px`;
}