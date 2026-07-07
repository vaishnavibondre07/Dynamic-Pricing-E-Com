import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Login />}
      />
    </Routes>
  );
}

export default App;

// import LoginUser from "./container/LoginUser"

// function App() {

//   return (
//     <>
//       < LoginUser />
//     </>
   
//   )
// }

// export default App
