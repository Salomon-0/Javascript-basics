
//Le DOM et le Virtual DOM

// Le DOM est la representation de la page web, quand on parle du manipulation du DOM on parle de manipulation du sites web

// C'est le vrai DOM en utilise directement Javascript 
const el = document.createElement("P")
el.textContent = "text"
document.body.appendChild(el)

// En Reactjs, on utilise le virtual DOM 
function App() {
  return <div>Salomon</div>
}
export default App()