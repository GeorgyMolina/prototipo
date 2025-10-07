import { Routes, Route, NavLink } from 'react-router-dom'
import Sidebar from './layout/Sidebar'
import Header from './layout/Header'
import Home from './pages/Home'
import Containers from './pages/Containers'
import ContainerDetail from './pages/ContainerDetail'
import Profile from './pages/Profile'


export default function App() {
  return (
    <div className="min-h-screen grid grid-cols-[260px_1fr]">
      <Sidebar />
      <div className="flex flex-col">
        <Header />
        <main className="p-6 lg:p-8 space-y-6 min-w-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/containers" element={<Containers />} />
            <Route path="/containers/:id" element={<ContainerDetail />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<div className='card p-6'>Not found</div>} />
          </Routes>
        </main>
      </div>
    </div>
  )
}