const container = document.getElementById('A');
const maDiv = document.createElement('div');
maDiv.classList.add('js-div');
container.appendChild(maDiv);
const monParagraphe = document.createElement('p');
monParagraphe.textContent = 'Ceci est un paragraphe';   
maDiv.appendChild(monParagraphe);
monParagraphe.textContent = 'Le texte a été modifié';
monParagraphe.style.backgroundColor='lightblue';
monParagraphe.style.textAlign= 'center';
monParagraphe.style.color= '#0f172a';   
maDiv.addEventListener('click', function () {
  monParagraphe.textContent = 'Un clic a été détecté';
});
