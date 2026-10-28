import Header from "./pages/header/Header"
import Footer from "./pages/footer/Footer"
import Main from "./pages/main/main"
import Cookies from "./pages/components/Cookies"

function App() {
  return (
    <div className="app-shell">
      <Header />
      <Main />
      <Footer />
      <Cookies />
    </div>
  )
}

export default App
