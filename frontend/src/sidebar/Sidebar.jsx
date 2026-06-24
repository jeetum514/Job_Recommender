import React from 'react'
import EmploymentType from './EmploymentType'
import JobPostingData from './JobPostingData'
import Location from './Location'

const Sidebar = ({handleChange, handleClick}) => {
  return (
    <div className='space-y-5'>
        <h3 className='text-lg font-bold mn-2'>Filters</h3>

        <Location handleChange={handleChange}/>
        <JobPostingData handleChange={handleChange}/> 
        <EmploymentType handleChange={handleChange}/>

    </div>
  )
}

export default Sidebar