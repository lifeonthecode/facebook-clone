import Header from "./Components/Header"
import LeftSideBar from "./Components/LeftSideBar"
import MiddleContent from "./Components/MiddleContent"
import RightSideBar from "./Components/RightSideBar"


function App() {

  return (
    <div>
      {/* Header Component  */}
      <Header />

      <div className="flex justify-between">
        {/* left side bar  */}
        <LeftSideBar />

        {/* middle Content  */}
        <MiddleContent />

        {/* right side bar  */}
          <RightSideBar />
      </div>
    </div>
  )
}

export default App
