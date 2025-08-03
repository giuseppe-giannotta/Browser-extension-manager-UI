function change() {
  var imgElement = document.getElementById('change-image');
  var body = document.getElementById('body');

  if (imgElement.src.includes('icon-sun.svg')) {
    imgElement.src = './assets/images/icon-moon.svg';
    body.classList.add('dark-mode');
  } else {
    imgElement.src = './assets/images/icon-sun.svg';
    body.classList.remove('dark-mode');
  }
}

function selectAll() {
  const inputs = document.querySelectorAll('input[type="checkbox"]');

  // Controlla se TUTTI i checkbox sono già selezionati
  const allChecked = Array.from(inputs).every((input) => input.checked);

  // Se lo sono, deseleziona tutti, altrimenti seleziona tutti
  inputs.forEach((input) => {
    input.checked = !allChecked;

    // Rendi sempre visibile il padre (.extension_item)
    const padre = input.closest('.extension_item');
    if (padre) {
      padre.style.display = 'flex'; // oppure 'flex', dipende dal tuo layout
    }
  });
}

function active() {
  const elementiPadre = document.getElementsByClassName('extension_item');
  for (let i = 0; i < elementiPadre.length; i++) {
    const elementoPadre = elementiPadre[i];
    const checkbox = elementoPadre.querySelector('input[type="checkbox"]');
    if (checkbox.checked) {
      elementoPadre.style.display = 'flex'; // o 'block' se usi quello
    } else {
      elementoPadre.style.display = 'none';
    }
  }
}

function notActive() {
  const elementiPadre = document.getElementsByClassName('extension_item');
  for (let i = 0; i < elementiPadre.length; i++) {
    const elementoPadre = elementiPadre[i];
    const checkbox = elementoPadre.querySelector('input[type="checkbox"]');
    if (!checkbox.checked) {
      elementoPadre.style.display = 'flex'; // o 'block'
    } else {
      elementoPadre.style.display = 'none';
    }
  }
}

function remove(button) {
  const parent = button.closest('.extension_item_bottom'); // va alla sezione corretta
  const checkbox = parent.querySelector('input[type="checkbox"]'); // trova la checkbox

  if (checkbox) {
    checkbox.checked = false; // disattiva la checkbox
  }
}
