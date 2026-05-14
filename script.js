// Como é um sistema sem banco de dados ou coisa do tipo para o botão não ficar sem nada coloquei esse console.
function botaoEntrar() {
  console.log(
    `Este sistema ainda em um simples front-end não trata-se de um site oficial`
  );
}

// INPUT - Ao clicar no input para digitar a data fiz esse sistema simples apenas visual(já que ainda n tenho sabedoria para ficar igual o site oficial)
// aonde se tiver vazio o input ele vai adicionar algo simulando uma data.
function inputDataClick() {
  const clicked = document.getElementById('inputData');
  if (clicked.value === '') {
    clicked.value = '__/__/____';
  }
}
// Aqui é se o mesmo tiver apenas clicado e não adicionado data nenhuma ou outro elemento o mesmo 'apaga' o que foi adiconado automaticamente.
function inputDataOut() {
  const outInput = document.getElementById('inputData');
  if (outInput.value === '__/__/____') {
    outInput.value = '';
  }
}
