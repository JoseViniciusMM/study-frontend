import './assets/estilo.css'

interface Cadastro {
  nome: string
  dataNascimento: string
  dependentes: number
  sexo: string
  aceitaTermos: boolean
}

const formulario = document.querySelector<HTMLFormElement>('#formulario')

formulario?.addEventListener('submit', (e) => {
  e.preventDefault()

  const nome = (document.querySelector<HTMLInputElement>('#nome'))?.value
  const dataNascimento = (document.querySelector<HTMLInputElement>('#dataNascimento'))?.value
  const dependentes = parseInt((document.querySelector<HTMLInputElement>('#dependentes'))?.value || '0')
  const sexo = (document.querySelector<HTMLInputElement>('input[name="sexo"]:checked'))?.value
  const aceitaTermos = (document.querySelector<HTMLInputElement>('#aceitaTermos'))?.checked

  const cadastro: Cadastro = {
    nome: nome || '',
    dataNascimento: dataNascimento || '',
    dependentes: dependentes,
    sexo: sexo || '',
    aceitaTermos: aceitaTermos || false
  }

  console.log(JSON.stringify(cadastro, null, 2))
  alert('Dados enviados! Verifique o console.')
  
  formulario.reset()
})