import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem';


const News = ({category}) => {
    //create a state to store the news articles
    const [articles,setArticles]=useState([]);
    //useEffect runs when the category changes
    useEffect(()=>{
        //Fetch API url
        fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=5860b4b327574bee9bad40b07d00bf93`)
        .then(res=>res.json())
        .then(data=>{
            setArticles(data.articles || [])
        })
    },[category]);

  return (
    <div>
      <h2 style={{marginTop: '10px',marginBottom: '30px',padding: '8px 0',fontSize: '24px',fontWeight: '700',textTransform: 'capitalize',color: '#22497eff',letterSpacing: '1px'}}>{category} News</h2>
      <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px'}}>
        {/* looping through articles */}
        {articles.map((news,index)=>(
            <NewsItem 
            key={index} 
            title={news.title} 
            description={news.description}
            image={news.urlToImage}
            url={news.url}
            />
        )
    )}
      </div>
    </div>
  )
}
export default News