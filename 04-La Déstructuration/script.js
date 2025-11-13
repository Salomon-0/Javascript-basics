
//La Déstructuration

const person = { firstName: "Salomon", age: 25 }
const { firstName, age } = person //On doit avoir le meme nom, c'est stricte
console.log(firstName, age)


const fruits = ["banane", "Pommes"]
const [alika, Amboa] = fruits //Pour le tableau on donne le nom qu'on veut
console.log(alika, Amboa)
