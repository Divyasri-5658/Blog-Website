import { useContext, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { UserAuthorContextObj } from '../../src/context/UserAuthorContext'
import { FaEdit } from 'react-icons/fa'
import { MdDelete, MdRestore } from 'react-icons/md'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


function articleById() {
  const { state } = useLocation()
  const [editArticleStatus, setEditArticleStatus] = useState(false)
  const { register, handleSubmit ,reset} = useForm()
  const { currentUser } = useContext(UserAuthorContextObj)
  const navigate = useNavigate()
  const [currentArticle, setCurrentArticle] = useState(state)
  const [commentStatus, setCommentStatus] = useState('')

  async function deleteArticle() {
    state.isArticleActive = false
    let res = await axios.put(`http://localhost:3000/author-api/articles/${state.articleId}`, state)
    if (res.data.message === 'article deleted or restored') {
      setCurrentArticle(res.data.payload)
    }
  }

  async function restoreArticle() {
    state.isArticleActive = true
    let res = await axios.put(`http://localhost:3000/author-api/articles/${state.articleId}`, state)
    if (res.data.message === 'article deleted or restored') {
      setCurrentArticle(res.data.payload)
    }
  }

  function enableEdit() {
    setEditArticleStatus(true)
  }

  async function onSave(modifiedArticle) {
    const articleAfterChanges = { ...state, ...modifiedArticle }
    const currentDate = new Date()
    articleAfterChanges.dateOfModification =
      currentDate.getDate() + '-' + currentDate.getMonth() + '-' + currentDate.getFullYear()

    let res = await axios.put(
      `http://localhost:3000/author-api/article/${articleAfterChanges.articleId}`,
      articleAfterChanges
    )

    if (res.data.message === 'article modified') {
      setEditArticleStatus(false)
      navigate(`/author-profile/articles/${state.articleId}`, { state: res.data.payload })
    }
  }

  async function addComment(commentObj){
    //add name of user to comment obj
      const articleAfterComment = { ...state, ...commentObj }
    commentObj.nameOfUser=currentUser.firstName;
    console.log(commentObj)
    //http put
    let res=await axios.put(`http://localhost:3000/user-api/comment/${currentArticle.articleId}`,commentObj);
    if(res.data.message==='comment added'){
      setCommentStatus(res.data.message)
    navigate(`/user-profile/articles/${state.articleId}`, { state: res.data.payload })
    reset()
    }
  }

  return (
    <div className="container ">
      {editArticleStatus === false ? (
        <>
          <div className="d-flex justify-contnet-between">
            <div className="mb-5 author-block w-100 px-4 py-2 rounded-2 d-flex justify-content-between align-items-center">
              <div>
                <p className="display-3 me-4">{state.title}</p>
                <span className="py-3">
                  <small className="text-secondary me-4">Created on : {state.dateOfCreation}</small>
                  <small className="text-secondary me-4">Modified on : {state.dateOfModification}</small>
                </span>
              </div>

              <div className="author-details text-center">
                <img src={state.authorData.profileImageUrl} width="60px" className="rounded-circle" alt="" />
                <p>{state.authorData.nameOfAuthor}</p>
              </div>
            </div>

            {currentUser.role === 'author' && (
              <div className="d-flex me-3">
                <button className="me-2 btn btn-light" onClick={enableEdit}>
                  <FaEdit className="text-warning" />
                </button>

                {state.isArticleActive === true ? (
                  <button className="me-2 btn btn-light" onClick={deleteArticle}>
                    <MdDelete className="text-danger fs-4" />
                  </button>
                ) : (
                  <button className="me-2 btn btn-light" onClick={restoreArticle}>
                    <MdRestore className="text-info fs-4" />
                  </button>
                )}
              </div>
            )}
          </div>

          <p className="lead mt-3 article-content" style={{ whiteSpace: 'pre-line' }}>
            {state.content}
          </p>

          <div>
            <div className="comments my-4">
              {state.comments.length === 0 ? (
                <p className="display-3">No comments yet..</p>
              ) : (
                state.comments.map(commentObj => (
                  <div key={commentObj._id}>
                    <p className="user-name">{commentObj?.nameOfUser}</p>
                    <p className="comment">{commentObj?.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          <h6>{commentStatus}</h6>
          {currentUser.role === 'user' && (
            <form onSubmit={handleSubmit(addComment)}>
              <input type="text" {...register('comment')} className="form-control mb-4" />
              <button className="btn btn-success">Add a comment</button>
            </form>
          )}
        </>
      ) : (
        <form onSubmit={handleSubmit(onSave)}>
          <div className="mb-4">
            <label htmlFor="title" className="form-label">
              Title
            </label>
            <input type="text" className="form-control" id="title" defaultValue={state.title} {...register('title')} />
          </div>

          <div className="mb-4">
            <label htmlFor="content" className="form-label">
              Content
            </label>
            <textarea
              className="form-control"
              id="content"
              rows="5"
              defaultValue={state.content}
              {...register('content')}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Save
          </button>
        </form>
      )}
    </div>
  )
}

export default articleById

    