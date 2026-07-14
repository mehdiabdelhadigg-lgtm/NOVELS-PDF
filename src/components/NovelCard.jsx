import React from 'react'
import { useMyNovels } from '../context/myNovelsContext'


 export default function NovelCard({novel,onClick}) {
  return (
    <div className='novel-card' onClick={onClick}>
      <div className='novel-card-image-container'>
        <img src={novel.image} alt={novel.title} className='novel-card-image' />
      </div>
      <div className='novel-card-details'>
        <h3 className='novel-card-title'>{novel.title}</h3>
        <p className='novel-card-volume'>volume:{novel.volumeNumber}</p>
      </div>
    </div>
  )
}
