

// Async et Await & fecth

async function getdata() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos/1') //appel API

  const data = await res.json() //  on récupère la réponse en format JSON

  console.log(data)

}
getdata() // On doit toujours l'appeler, c'est ce qu'on appele fonction