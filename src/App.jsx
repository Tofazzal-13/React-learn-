
import './App.css'
import ToDo from './todo'
import Actor from './actor'
import Singer from './singer';

function App() {
  // const time = 50;
  // const actors = ["Bappa Raj", "Omor Sunny", "Salman Shah", "Jasim", "Razzak"];
  const singers = [ 
    {id: 1, name: "Dr. Mahfuz", age: 68},
    {id: 2, name: "Tahsan", age: 45},
    {id: 3, name: "shuvro Deb", age: 57},
  ]

  

  return (
    <>
      <h1>React core concept</h1>
      {
        singers.map(singer => <Singer key = {singer.id} singer = {singer}></Singer>)
      }

      {/* {
        actors.map(actor => <Actor  actor= {actor}></Actor>)
      } */}
      {/* <ToDo task = "learn react" isDone = {true} time = {time}></ToDo>
      <ToDo task = "Revice js" isDone = {false}></ToDo>
      <ToDo task = "Take a Shower" isDone = {true} time = "100"></ToDo> */}

      {/* <Person name="towfique"></Person>
      <div className='cards'>
        <Jobs count="5" title="Web developer"></Jobs>
        <Jobs count="9" title="Apps developer"></Jobs>
      </div> */}

    </>
  )
}

function Person({ name }) {
  return (
    <>
      <h3>my name is : {name} </h3>
    </>
  )
}

function Jobs({ count = 0 , title }) {
  return (
    <>
      <div className='card'>
        <h5>Jobs vacancy: {count}</h5>
        <p >Jobs title: <span className='text'>{title}</span></p>
      </div>
    </>
  )
}

export default App
