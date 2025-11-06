const fn1 = () => {
  setTimeout(() => {
    fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then((response) => response.json())
      .then((json) => console.log(json))
    document.body.style.background = 'red'
  }, 4000)
  setTimeout(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => response.json())
      .then((json) => console.log(json))

    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((json) => console.log(json))
  }, 10000)
  setTimeout(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then((response) => response.json())
      .then((json) => console.log(json))
    document.body.style.background = 'white'
  }, 15000)
}
