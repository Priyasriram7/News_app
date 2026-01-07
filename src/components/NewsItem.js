import React from 'react'

const NewsItem = ({title,description,image,url}) => {
  return (
    <div onClick={()=> window.open(url,"_blank")} style={{
      background: '#ffffff',
        borderRadius: '15px',
        overflow: 'hidden',
        cursor: 'pointer',
        boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
        transition: '0.3s'
    }}
    onMouseEnter={e =>
        (e.currentTarget.style.transform = 'translateY(-6px)')
      }
      onMouseLeave={e =>
        (e.currentTarget.style.transform = 'translateY(0)')
      }
      >
      <img src={image || 'https://dummyimage.com/300x180/000/0011ff' }
      alt='News'
      style={{width:'100%', height: '180px', objectFit:'cover'}}
      />
      <div style={{ padding: '15px', textAlign: 'left' }}>
        <h4 style={{ marginBottom: '10px' }}>{title}</h4>
        <p style={{ color: '#555', fontSize: '14px' }}>
          {description || 'No description available'}
        </p>
      </div>
    </div>
  )
}

export default NewsItem