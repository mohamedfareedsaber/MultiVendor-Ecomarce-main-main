import { useEffect } from "react"; // useState is no longer needed
import { useSelector, useDispatch } from 'react-redux'
import Router from './router/Router'
import { getRoutes } from "./router/routes"; // Ensure this path is correct, previously it was 'routes'
import { get_user_info } from "./store/Reducers/authReducer";

function App() {
  const dispatch = useDispatch()
  const { token } = useSelector(state => state.auth)

  // Call getRoutes directly to get the complete, top-level array of all application routes.
  // getRoutes() now returns the fully structured array including public,
  // MainLayout-wrapped, and standalone routes (like the invoice page).
  const allRoutes = getRoutes();

  useEffect(() => {
    if (token) {
      // Dispatch action to get user info if a token exists
      dispatch(get_user_info())
    }
  }, [token, dispatch]) // Add 'dispatch' to dependency array as it's used inside useEffect

  // Pass the complete routes array to the Router component
  return <Router allRoutes={allRoutes} />
}

export default App;