const form = document.getElementById("form");
const sucesso = document.getElementById("sucesso");

const campos = {
  nome: document.getElementById("nome"),
  nascimento: document.getElementById("nascimento"),
  cpf: document.getElementById("cpf"),
  sexo: document.getElementById("sexo"),
  email: document.getElementById("email"),
  telefone: document.getElementById("telefone"),
};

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
function validarCPF(valor) {
  const cpf = somenteDigitos(valor);
  if (!cpf) return "Informe seu CPF.";
  if (cpf.length !== 11) return "O CPF deve ter 11 dígitos.";
  if (/^(\d)\1{10}$/.test(cpf)) return "CPF inválido.";

  const calcularDigito = (base) => {
    let soma = 0;
    for (let i = 0; i < base.length; i++) {
      soma += Number(base[i]) * (base.length + 1 - i);
    }
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  const d1 = calcularDigito(cpf.slice(0, 9));
  const d2 = calcularDigito(cpf.slice(0, 10));

  if (d1 !== Number(cpf[9]) || d2 !== Number(cpf[10])) return "CPF inválido.";
  return "";
}

function validarSexo(valor) {
  return valor ? "" : "Selecione uma opção.";
}

function validarEmail(valor) {
  const email = valor.trim();
  if (!email) return "Informe seu e-mail.";
  const regex =  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ ;
  if (!regex.test(email)) return "Informe um e-mail válido.";
  return "";
}

function validarTelefone(valor) {
  const tel = somenteDigitos(valor);
  if (!tel) return "Informe seu telefone.";
  if (tel.length < 10 || tel.length > 11) return "Informe DDD + número.";

  const ddd = Number(tel.slice(0, 2));
  if (ddd < 11 || ddd > 99) return "DDD inválido.";
  if (tel.length === 11 && tel[2] !== "9") return "Celular deve começar com 9.";
  return "";
}

const validadores = {
  nome: validarNome,
  nascimento: validarNascimento,
  cpf: validarCPF,
  sexo: validarSexo,
  email: validarEmail,
  telefone: validarTelefone,
};

/* ---------- Exibição de erros ---------- */
function mostrarResultado(nome, mensagem) {
  const campo = campos[nome];
  const span = document.getElementById(`erro-${nome}`);

  span.textContent = mensagem;
  campo.classList.toggle("invalid", Boolean(mensagem));
  campo.classList.toggle("valid", !mensagem);
  campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
}

function validarCampo(nome) {
  const mensagem = validadores[nome](campos[nome].value);
  mostrarResultado(nome, mensagem);
  return !mensagem;
}

/* Valida ao sair do campo; depois que já houve erro, revalida enquanto digita */
Object.keys(campos).forEach((nome) => {
  const campo = campos[nome];

  campo.addEventListener("blur", () => validarCampo(nome));
  campo.addEventListener("input", () => {
    sucesso.classList.remove("show");
    if (campo.classList.contains("invalid")) validarCampo(nome);
  });
  campo.addEventListener("change", () => validarCampo(nome));
});

/* ---------- Envio ---------- */
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const resultados = Object.keys(campos).map((nome) => validarCampo(nome));
  const tudoValido = resultados.every(Boolean);

  if (!tudoValido) {
    sucesso.classList.remove("show");
    const primeiroInvalido = form.querySelector(".invalid");
    if (primeiroInvalido) primeiroInvalido.focus();
    return;
  }

  const dados = Object.fromEntries(
    Object.entries(campos).map(([nome, campo]) => [nome, campo.value.trim()])
  );
  console.log("Dados válidos:", dados);



  sucesso.classList.add("show");
  form.reset();
  Object.values(campos).forEach((campo) => {
    campo.classList.remove("valid", "invalid");
    campo.removeAttribute("aria-invalid");
  });
});
