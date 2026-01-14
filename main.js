const btnGerar = document.getElementById("btnGerarSenha");
const display = document.getElementById("display");
const iptTamanho = document.getElementById("tamanhoSenha");

const letraM = document.getElementById("letraM");
const letram = document.getElementById("letram");
const numbers = document.getElementById("numbers");
const otherChars = document.getElementById("otherChars");

btnGerar.addEventListener("click", () => {
  return criarSenha(iptTamanho.value);
});

const char =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz123456789-=!@#$%¨&*()<>:?,.;/`[]{}^~'|";

const maiusLet = char.slice(0, 26);
const minusLet = char.slice(26, 52);

function criarSenha(tamanho) {
  let senha = "";
  let resume = "";

  if (letraM.checked) resume += maiusLet;
  if (letram.checked) resume += minusLet;
  if (numbers.checked) resume += "123456789";
  if (otherChars.checked) resume += "-=!@#$%¨&*()<>:?,.;/`[]{}^~'|";
  if (resume.length === 0) {
    alert("Selecione alguma opção");
    return;
  }
  for (let i = 0; i < tamanho; i++) {
    senha += resume[Math.floor(Math.random() * resume.length)];
  }
  console.log(resume);
  return (display.value = senha);
}
