import {useState,useEffect} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import { UserAuthorContextObj } from '../../src/context/UserAuthorContext'
import { useContext } from 'react'
import './Articles.css'
function Articles() {

  const [articles,setArticles]=useState([])
  const [error,setError]=useState('')
  const navigate=useNavigate()
  const {currentUser}=useContext(UserAuthorContextObj)
  async function getArticles(){
        let res=await axios.get('http://localhost:3000/author-api/article')
        if(res.data.message=='articles'){
          setArticles(res.data.payload)
        }else{
          setError(res.data.message)
        }
  }
  // 
  function articlesId(articleObj) {
  const id = articleObj.articleId || articleObj._id; // fallback if your backend uses _id
  if (currentUser?.role === 'author') {
    navigate(`/author-profile/articles/${id}`, { state: articleObj });
  } else {
    navigate(`/user-profile/${currentUser?.email}/${id}`, { state: articleObj });
  }
}


  useEffect(()=>{
      getArticles()
  },[])
  console.log(articles)
  return (
    <div className='container'>
      <div>
        <div className=' cards'>
              {
                articles.map((articleObj)=><div className='col' key={articleObj.articleId}>
                  <div className='card h-100 art'>
                     <div className="card-body">
                      <div className="author-details text-end">
                        <img src={articleObj.authorData.profileImageUrl} width="40px" className='rounded-circle' alt="" />
                         <p>
                          <small className='text-secondary'>
                            {articleObj.authorData.nameOfAuthor}
                          </small>
                         </p>
                      </div>
                      <h5 className='card-title'>{articleObj.title}</h5>
                      <p className='card-text'>
                        {
                           articleObj.content.substring(0,80)+"...."
                        }
                      </p>
                      <button className='custom-btn btn-4' onClick={()=>articlesId(articleObj)}>Read More</button>
                     </div>
                     <div className='card-footer'>
                        <small className='text-body-secondary'>
                          Last updated on {articleObj.dateOfModification}
                        </small>
                     </div>
                  </div>
                </div>
                )
              }
        </div>
      </div>
    </div>
  )
}

export default Articles