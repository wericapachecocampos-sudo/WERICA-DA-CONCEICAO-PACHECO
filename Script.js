const somenteDigitos = (valor) => valor.replace(/\D/g, "");

function mascaraData(valor) {
  return somenteDigitos(valor)
    .slice(0, 8)
    .replace(/^(\d{2})(\d)/, "$1/$2")
    .replace(/^(\d{2})\/(\d{2})(\d)/, "$1/$2/$3");
}

function mascaraCPF(valor) {
  return somenteDigitos(valor)
    .slice(0, 11)
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1-$2");
}

function mascaraTelefone(valor) {
  const d = somenteDigitos(valor).slice(0, 11);
  if (d.length <= 2) return d.replace(/^(\d*)/, "($1");
  if (d.length <= 6) return d.replace(/^(\d{2})(\d*)/, "($1) $2");
  if (d.length <= 10) return d.replace(/^(\d{2})(\d{4})(\d*)/, "($1) $2-$3");
  return d.replace(/^(\d{2})(\d{5})(\d*)/, "($1) $2-$3");
}

campos.nascimento.addEventListener("input", (e) => {
  e.target.value = mascaraData(e.target.value);
});
campos.cpf.addEventListener("input", (e) => {
  e.target.value = mascaraCPF(e.target.value);
});
campos.telefone.addEventListener("input", (e) => {
  e.target.value = mascaraTelefone(e.target.value);
});


function validarNome(valor) {
  const nome = valor.trim().replace(/\s+/g, " ");
  if (!nome) return "Informe seu nome completo.";
  if (!/^[A-Za-zÀ-ÿ' ]+$/.test(nome)) return "Use apenas letras no nome.";
  if (nome.split(" ").length < 2) return "Informe nome e sobrenome.";
  if (nome.length < 5) return "O nome está muito curto.";
  return "";
}

function validarNascimento(valor) {
  if (!valor) return "Informe sua data de nascimento.";
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(valor)) return "Use o formato dd/mm/aaaa.";

  const [dia, mes, ano] = valor.split("/").map(Number);
  const data = new Date(ano, mes - 1, dia);
  const existe =
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia;

  if (!existe) return "Essa data não existe.";
  if (data > new Date()) return "A data não pode estar no futuro.";
  if (ano < 1900) return "Informe um ano a partir de 1900.";
  return "";
}
