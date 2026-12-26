export function setupCounter(element: HTMLButtonElement) {
  let counter = 0
  const setCounter = (count: number) => {
    counter = count
    element.innerHTML = `Count is ${counter}`
  }
  element.addEventListener('click', () => setCounter(counter + 1))
  setCounter(0)
}
// Realizar o GET e printar no console da seguinte rota: https://dummyjson.com/products
// Criar uma API (tema livre) utilizando Json server e fazer POST, PUT E DELETE utilizando fetch

//https://www.npmjs.com/package/json-server
