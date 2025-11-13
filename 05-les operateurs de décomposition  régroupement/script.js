
//les operateurs de décomposition / régroupement

const arr1 = [1, 2]
const arr2 = [...arr1, 3, 4] // Les trois points Récupère les valeurs du tableau numeros 1 arr1
console.log(arr2)

const user1 = { name: "Salomon", age: 18 }
const user2 = { ...user1, name: "Salomon", age: 18 }
console.log(user2)

const name = "Salomon"
const msg = `Bienvenue ${name}` // `` baktit les guillemets de la touche 7 
console.log(msg)
