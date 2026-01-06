import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
         <div className='flex justify-between items-center bg-blue-900 py-6 px-10'>
                <h2 className='text-center  text-2xl font-semibold'>Media Search</h2>
<div className='flex gap-5 text-xl items-center'>
<Link className='text-base bg-white text-black rounded px-4 py-2 font-medium' to='/'>Search</Link>
<Link className='text-base bg-white text-black rounded px-4 py-2 font-medium' to='/collection'>Collection</Link>
</div>
            </div>
  )
}

export default Navbar