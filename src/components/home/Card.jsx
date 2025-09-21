import React from 'react'
import { Button } from '../index'
import { Link } from 'react-router-dom'

function Card({title, icon, description}) {
  return (
    <div className="bg-[#1e293b] rounded-xl p-8 w-80 h-[550px] text-white shadow-xl transform scale-105 border border-purple-500">
      <h3 className="text-lg font-semibold">{title}</h3>
      {icon && (
        <img 
          src={icon} 
          className="object-contain mb-4 py-3"
        />
      )}
      <Link to={"/signin"}>
        <Button className='w-full mt-6 py-3'>
          Start Now
        </Button>
      </Link>
      <ul className="mt-6 space-y-3 text-sm">
        {description.map((describe, index) => (
          <li key={index} className="flex items-center gap-2">{describe}</li>
        ))}
      </ul>
    </div>
  )
}

export default Card