import React, { use } from 'react'
import CourseTab from './CourseTab'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useParams } from 'react-router-dom'
function EditCourse() {
  const courseId = useParams().courseId;
  return (
    <div className='flex-1'>
        <div className=' items-center justify-between mb-5'>
            <h1 className='font-bold text-xl'>Add information regarding course </h1>
            <Link to={`/admin/course/${courseId}/lecture`}>
            <Button  className ="hover:text-blue-600" variant="link" > Go to lecture page </Button>
            </Link>
            <CourseTab />
        </div>
    </div>
  )
}

export default EditCourse