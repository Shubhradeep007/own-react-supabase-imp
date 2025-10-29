import { useEffect } from "react";
import "./App.css";
import { RouterProvider } from "react-router-dom";
import Router from "./routes/Router";
import { Provider } from "react-redux";
import { Store } from "./hooks/Redux-toolkit/Store";
import { getCurrentSession } from "./hooks/Redux-toolkit/Auth/AuthSlice";

function App() {
  useEffect(() => {
    // Check for existing session on app load
    Store.dispatch(getCurrentSession());
  }, []);

  return (
    <>
      <Provider store={Store}>
        <RouterProvider router={Router} />
      </Provider>
    </>
  );
}

export default App;
