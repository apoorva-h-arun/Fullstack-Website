import ClerkProviderWithRoutes from "./auth/ClerkProviderWithRoutes.jsx"
import {Routes, Route} from "react-router-dom"
import {Layout} from "./layout/Layout.jsx"
import {ChallengeGenerator} from "./challenge/ChallengeGenerator.jsx"
import {HistoryPanel} from "./history/HistoryPanel.jsx"
import {AuthenticationPage} from "./auth/AuthenticationPage.jsx"
import './App.css'

function App() {
  return <ClerkProviderWithRoutes>
    <Routes>

      //Redirect /sign-in/anything to /sign-in
      <Route path = "/sign-in/*" element = {<AuthenticationPage/>} />
      //Clerk handles showing the right page (sign up/sign in)
      <Route path = "/sign-up" element = {<AuthenticationPage/>} />
      <Route element = {<Layout/>}>
        <Route path = "/" element = {<ChallengeGenerator/>}/>
        <Route path = "/history" element = {<HistoryPanel/>}/>
      </Route>
    </Routes>
  </ClerkProviderWithRoutes>
}

export default App
