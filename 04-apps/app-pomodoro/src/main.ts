const tempoDisplay = document.getElementById("tempo-display")!;
const faseAtual = document.getElementById("fase-atual-texto")!;
const contador = document.getElementById("contador-ciclos")!;

const btnIniciar = document.getElementById("btn-iniciar")!;
const btnPausar = document.getElementById("btn-pausar")!;
const btnResetar = document.getElementById("btn-resetar")!;

const btnPomodoro = document.getElementById("btn-pomodoro")!;
const btnPausaCurta = document.getElementById("btn-pausa-curta")!;
const btnPausaLonga = document.getElementById("btn-pausa-longa")!;

const inputFoco = document.getElementById("cfg-foco") as HTMLInputElement;
const inputCurta = document.getElementById("cfg-curta") as HTMLInputElement;
const inputLonga = document.getElementById("cfg-longa") as HTMLInputElement;
const inputCiclos = document.getElementById("cfg-ciclos") as HTMLInputElement;
const btnSalvar = document.getElementById("btn-salvar-cfg")!;

let config = {
  foco: 25,
  pausaCurta: 5,
  pausaLonga: 15,
  ciclos: 4
};

let estado = {
  fase: 'foco',
  tempoRestante: config.foco * 60,
  rodando: false,
  cicloAtual: 0
};

let intervalo: number;

let historico = {
  pomodorosHoje: 0,
  totalPomodoros: 0
};

function salvarEstado() {
  localStorage.setItem("estado", JSON.stringify(estado));
}

function salvarConfig() {
  localStorage.setItem("config", JSON.stringify(config));
}

function salvarHistorico() {
  localStorage.setItem("historico", JSON.stringify(historico));
}

function carregarDados() {
  let estado = localStorage.getItem("estado");
  let config = localStorage.getItem("config");
  let historico = localStorage.getItem("historico");

  if (estado) estado = JSON.parse(estado);
  if (config) config = JSON.parse(config);
  if (historico) historico = JSON.parse(historico);
}

function duracaoDaFase(fase: string) {
  if (fase == "foco") {
    return config.foco * 60;
  }

  if (fase == "pausaCurta") {
    return config.pausaCurta * 60;
  }

  return config.pausaLonga * 60;
}

function formatarTempo(segundos: number) {
  let min = Math.floor(segundos / 60);
  let seg = segundos % 60;

  let m = min < 10 ? "0" + min : min;
  let s = seg < 10 ? "0" + seg : seg;

  return `${m}:${s}`;
}

function atualizarDisplay() {
  tempoDisplay.textContent = formatarTempo(estado.tempoRestante);

  if (estado.fase == "foco") {
    faseAtual.textContent = "Foco";
  } else if (estado.fase == "pausaCurta") {
    faseAtual.textContent = "Pausa Curta";
  } else {
    faseAtual.textContent = "Pausa Longa";
  }

  contador.textContent =
    historico.pomodorosHoje.toString();
}

function iniciar() {
  if (estado.rodando) return;
  estado.rodando = true;

  intervalo = window.setInterval(() => {
    estado.tempoRestante--;
    atualizarDisplay();
    if (estado.tempoRestante <= 0) {
      finalizarFase();
    }
  }, 1000);

  salvarEstado();
}

function pausar() {
  if (estado.rodando) {
    clearInterval(intervalo);
    estado.rodando = false;
  } else {
    iniciar();
  }

  salvarEstado();
}

function resetar() {
  clearInterval(intervalo);
  estado.rodando = false;
  estado.tempoRestante = duracaoDaFase(
    estado.fase
  );

  atualizarDisplay();
  salvarEstado();
}

function finalizarFase() {
  clearInterval(intervalo);

  if (estado.fase == "foco") {
    estado.cicloAtual++;
    historico.pomodorosHoje++;
    historico.totalPomodoros++;

    if (estado.cicloAtual >= config.ciclos) {
      estado.fase = "pausaLonga";
      estado.cicloAtual = 0;
    } else {
      estado.fase = "pausaCurta";
    }
  } else {
    estado.fase = "foco";
  }

  estado.tempoRestante =
    duracaoDaFase(estado.fase);
  estado.rodando = false;

  salvarEstado();
  salvarHistorico();
  atualizarDisplay();
  iniciar();
}

function trocarFase(fase: string) {
  clearInterval(intervalo);

  estado.rodando = false;
  estado.fase = fase;
  estado.tempoRestante =
    duracaoDaFase(fase);

  salvarEstado();
  atualizarDisplay();
}

function salvarConfiguracoes() {
  let foco = Number(inputFoco.value);
  let curta = Number(inputCurta.value);
  let longa = Number(inputLonga.value);
  let ciclos = Number(inputCiclos.value);

  if (
    foco <= 0 ||
    curta <= 0 ||
    longa <= 0 ||
    ciclos <= 0
  ) {
    alert("Valores inválidos.");
    return;
  }

  config.foco = foco;
  config.pausaCurta = curta;
  config.pausaLonga = longa;
  config.ciclos = ciclos;

  salvarConfig();

  if (!estado.rodando) {
    estado.tempoRestante =
      duracaoDaFase(estado.fase);
  }
  atualizarDisplay();
}

btnIniciar.addEventListener(
  "click",
  iniciar
);

btnPausar.addEventListener(
  "click",
  pausar
);

btnResetar.addEventListener(
  "click",
  resetar
);

btnPomodoro.addEventListener(
  "click",
  () => trocarFase("foco")
);

btnPausaCurta.addEventListener(
  "click",
  () => trocarFase("pausaCurta")
);

btnPausaLonga.addEventListener(
  "click",
  () => trocarFase("pausaLonga")
);

btnSalvar.addEventListener(
  "click",
  salvarConfiguracoes
);

carregarDados();

inputFoco.value = config.foco.toString();
inputCurta.value = config.pausaCurta.toString();
inputLonga.value = config.pausaLonga.toString();
inputCiclos.value = config.ciclos.toString();

atualizarDisplay();