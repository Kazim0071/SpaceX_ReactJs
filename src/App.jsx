import { BrowserRouter, Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import {
  Homepage,
  Capsules,
  Cores,
  Crew,
  SingleCrew,
  Dragons,
  SingleDragon,
  Landpads,
  SingleLandpad,
  Launches,
  Roadster,
  Error,
  SingleLaunches,
  Launchpads,
  SingleLaunchpad,
  Payloads,
  Rockets,
  SingleRocket,
  Ships,
  SingleShip,
  Starlink,
} from "./pages"

const routes = [
  { path: "/", element: <Homepage /> },
  { path: "/capsules", element: <Capsules /> },
  { path: "/cores", element: <Cores /> },
  { path: "/crew", element: <Crew /> },
  { path: "/crew/:id", element: <SingleCrew /> },
  { path: "/dragons", element: <Dragons /> },
  { path: "/dragons/:id", element: <SingleDragon /> },
  { path: "/landpads", element: <Landpads /> },
  { path: "/landpads/:id", element: <SingleLandpad /> },
  { path: "/launches", element: <Launches /> },
  { path: "/launches/:id", element: <SingleLaunches /> },
  { path: "/launchpads", element: <Launchpads /> },
  { path: "/launchpads/:id", element: <SingleLaunchpad /> },
  { path: "/payloads", element: <Payloads /> },
  { path: "/roadster", element: <Roadster /> },
  { path: "/rockets", element: <Rockets /> },
  { path: "/rockets/:id", element: <SingleRocket /> },
  { path: "/ships", element: <Ships /> },
  { path: "/ships/:id", element: <SingleShip /> },
  { path: "/starlink", element: <Starlink /> },
  { path: "*", element: <Error /> },
]

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        {routes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}


