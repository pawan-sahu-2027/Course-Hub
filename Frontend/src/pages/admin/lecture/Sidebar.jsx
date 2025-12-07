// import { ChartNoAxesColumn, SquareLibrary } from 'lucide-react'
// import React from 'react'
// import { Link, Outlet } from 'react-router-dom'

// function Sidebar() {
//   return (
//     <div className='flex'>
//     <div className='hidden lg:block w-[250px] sm:w-[300] space-y-8 border-r border-r-gray-300 dark:border-gray-700 bg-[#f0f0f0] p-5  top-0 h-screen '>
//         <div className='mt-20 space-y-4'>
//             <Link to={"/admin/dashboard"} className="flex items-center gap-2">
//             <ChartNoAxesColumn size={22} />
//                 <h1>Deshboard</h1>
            
//             </Link>
//             <Link to={"/admin/course"} 
            
//             className="flex items-center gap-2"
//             >
//             <SquareLibrary size={22} />
//                 <h1>Courses</h1>
            
//             </Link>
//         </div>
//         </div>

//         {/* Right side  */}
//         <div className='flex-1 p-5'>
//           <Outlet />
//         </div>
        
//     </div>
//   )
// }

// export default Sidebar

import { ChartNoAxesColumn, SquareLibrary } from 'lucide-react'
import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Sidebar() {
  return (
    <div className="flex mt-20">
      
      {/* Left Sidebar */}
      <div className="hidden lg:block w-[250px] space-y-8 border-r border-gray-300 bg-[#f0f0f0] p-5 h-screen sticky top-0">
        <div className=" space-y-4 ">
          
          <Link to="/admin/dashboard" className="flex items-center gap-2">
            <ChartNoAxesColumn size={22} />
            <h1>Dashboard</h1>
          </Link>

          <Link to="/admin/course" className="flex items-center gap-2">
            <SquareLibrary size={22} />
            <h1>Courses</h1>
          </Link>

        </div>
      </div>

      {/* Right side content */}
      <div className="flex-1 md:p-24 p-2 bg-white">
        <Outlet />
      </div>
    </div>
  )
}

export default Sidebar
