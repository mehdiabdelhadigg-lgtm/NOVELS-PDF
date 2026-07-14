import React from 'react'
import { useParams } from 'react-router-dom'
import { getNovelById } from '../database/data'

export default function reading() {
  const {id}=useParams()
const novel=getNovelById(id);
  return (
    <div className='page'>
      {novel.text}
    </div>
  )
}
