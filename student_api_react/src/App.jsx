// // import Home from "./Home";

// // import Counter from "./Hooks/UseState/Counter.jsx";
// // import Score from "./Hooks/UseState/Score.jsx";

// // function Players(props) {
// //   return (
// //     <div className="players">
// //     <h2>List of Players</h2>

// //       {props.data.map((player) => (
// //         <div key={player.id} className="player-card">
// //           <h3>ID: {player.id}</h3>
// //           <h3>Name: {player.name}</h3>
// //           <h3>Team: {player.team}</h3>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }



// // function Data(props) {
// //   console.log(props);

// //   return (
// //     <div className="data">
// //       <h2>Data Component</h2>
// //       <h2>College Name: {props.name}</h2>
// //     </div>
// //   );
// // }

// // function App() {

// //   let players_data = [
// //     {
// //       id: 100,
// //       name: "Kohli",
// //       team: "India"
// //     },
// //     {
// //       id: 101,
// //       name: "Rohit",
// //       team: "India"
// //     },
// //     {
// //       id: 102,
// //       name: "Dhoni",
// //       team: "India"
// //     },
   
// //   ];

// //   return (
// //     <div className="app">
// //       <h1>This is the App component</h1>
// //       <h2>Welcome to my React project!</h2>

// //       <Home />
// //       <Counter />
// //       <Score />

// //       <Data name="SECE" />

// //       <Players data={players_data} />
// //     </div>
// //   );
// // }

// // export default App;

// import React from 'react'
// import Counter from './Hooks/UseState/Counter'
// import Score from './Hooks/UseState/Score'
// import Flipkart from './Components/Flipkart'
// import { MobileContext } from './Components/MobileContext'
// import User from './Hooks/UseState/UseEffect/User'
// import Fetch_Api from './Components/Fetch_Api'
// import Registration from './Components/Registration'
// import { Route,Routes,BrowserRouter } from 'react-router-dom'
// //  import './App.css'
//  import About from './Pages/About'
//  import Contact from './Pages/Contact'
//  import Home from './Pages/Home'
//  import Navbar from './Components/Navbar'

// function App() {
//   const mobile="Iphone 17 pro max";
//   return (
//     <div>
//       {/* <h1>App Component</h1> */}
//       {/*<Counter/>
//       <Score/>*/}
//       {/*<Flipkart mobile={mobile} />*/}
//       {/*<MobileContext.Provider value={mobile}>
//         <Flipkart/>
//       </MobileContext.Provider>*/}
      
//       {/* <User/>
//       <Fetch_Api/> */}
//       {/* <Registration/> */}
    
//      <BrowserRouter>
//      <Navbar/>
//      <Routes>
//       <Route path='/home' element={<Home/>}/>
//       <Route path='/about' element={<About/>}/>
//       <Route path='/contact' element={<Contact/>}/>
//      </Routes>
//      </BrowserRouter>
//     </div>
//   )
// }

// export default App

import React from 'react';
import Home from './Pages/Home';
import './App.css';

function App() {
    return (
        <div>
            <Home />
        </div>
    );
}

export default App;