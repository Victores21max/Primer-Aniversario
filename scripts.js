// Crear corazones flotantes
for (let i = 0; i < 20; i++) {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = 5 + Math.random() * 5 + 's';
  heart.innerHTML = '❤️‍🩹';
  document.body.appendChild(heart);
}

// Mostrar mensaje sorpresa al hacer clic en el botón
function mostrarSorpresa() {
  document.getElementById("sorpresa").style.display = "block";
}
