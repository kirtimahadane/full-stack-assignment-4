
import {  createRootRoute, Outlet, Link } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: ()=>(
    <div className='max-w-5xl min-h-screen'>
      <header className='w-full h-10 bg-indigo-500 text-white rounded '>
        <div className='text-left'>
          <p className='pt-2 mx-2'>GoShop</p>
        </div>
        <nav className='flex justify-end -my-6' >
        <Link to="/" className='text-sm'>Home</Link>
        <Link to="/state-challenge" className='mx-2 text-sm'>Shopping Cart</Link>
        </nav>
      </header>
      <main className='p-8 '>
        <Outlet />
      </main>

    </div>
      )
})


