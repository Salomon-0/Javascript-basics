
//les Callbacks

function processUsers(action) {
  const name = "Salomon"
  action(name)
}
processUsers((name) => {
  console.log(name)
})