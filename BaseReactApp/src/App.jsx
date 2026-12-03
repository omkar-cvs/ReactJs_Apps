import "./App.css";
import DefaultLayout from "./components/layout/DefaultLayout.jsx";
import { BrowserRouter } from "react-router-dom";
import AppRouter from "./router/AppRouter.jsx";

function App() {
  return (
    <>
      {/* <h2>Welcome to React App </h2> */}

      <BrowserRouter>
        <AppContext.Provider value={}>
           <AppRouter />
        </AppContext.Provider>
      </BrowserRouter>
    </>
  );
}

export default App;
