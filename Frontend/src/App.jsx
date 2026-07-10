import { Routes, Route } from "react-router-dom";
import LoginUser from "./container/LoginUser";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<LoginUser />}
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
