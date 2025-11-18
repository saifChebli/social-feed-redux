
import Feed from './components/Feed'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

const App = () => {
  return (
    <div className='bg-gray-200 min-h-screen'>
      <Navbar />
      <div className='flex'>
        <Sidebar />
        <main className='flex-1 p-6'>
          <Feed />
        </main>
      </div>
    </div>
  )
}

export default App