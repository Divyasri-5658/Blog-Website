import {useContext,useEffect} from 'react'
import { UserAuthorContextObj } from '../../src/context/UserAuthorContext'
import { useUser } from '@clerk/clerk-react'
import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './home.css'

function home() {
  const {currentUser,setCurrentUser}=useContext(UserAuthorContextObj)
  const {isSignedIn,user,isLoaded}=useUser()
  const [error,setError]=useState("");
    const navigate=useNavigate();
  async function onSelectRole(e){
     setError('')
     const selectedRole=e.target.value;
     currentUser.role=selectedRole;
     
     let res=null;
     try{
     if(selectedRole=='author'){
      res=await axios.post('http://localhost:3000/author-api/author',currentUser)
      let {message,payload}=res.data;
      if(message=='author'){
        setCurrentUser({...currentUser,...payload})
      localStorage.setItem("currentuser",JSON.stringify(payload))
      }
      else{
        setError(message)
      }
    }
      if(selectedRole=='user'){
      res=await axios.post('http://localhost:3000/user-api/user',currentUser)
      let {message,payload}=res.data;
      if(message=='user'){
        setCurrentUser({...currentUser,...payload})
      localStorage.setItem("currentuser",JSON.stringify(payload))
      }
      else{
        setError(message);
      }
    }
  }
   catch(err){
    setError(message)
   }
  }
  useEffect(()=>{
    if(isSignedIn===true){
   setCurrentUser(
    {
      ...currentUser,
      firstName:user?.firstName,
      email:user?.emailAddresses[0].emailAddress,
      profileImageUrl:user?.imageUrl
    }
   );
  }
 },[isLoaded])
 useEffect(()=>{
  if(currentUser?.role=='user'&& error.length==0){
    navigate(`/user-profile/${currentUser.email}`)
  }
  if(currentUser?.role=='author' && error.length==0){
    navigate(`/author-profile/${currentUser.email}`)
  }

 },[currentUser]); 
 
  return (
    <div>
      {
      isSignedIn==false && <div className='write'>
           <p>Discover stories, share thoughts, and explore creativity in one place.</p>
           <p>          Every blog here is more than just words — it’s a journey, a perspective, a spark of inspiration.</p>

           <p>          Whether you’re here to read, write, or reflect, this is your corner of the internet to connect and grow.</p>

<p>📚 Dive into articles that matter.</p>
<p>✍️ Share your voice with the world. </p>
   <p>🌍 Join a community of curious minds.</p>
      </div>
      }
      {
         isSignedIn === true &&
        <div>
          <div className='d-flex justify-content-evenly align-items-center bg-info p-3'>
            <div className='text-white'>
              <p className="display-6" style={{ fontFamily: "serif" }}>
                Welcome to Your Blogging Journey!
              </p>
            </div>
            
           
          </div>
          <p className="lead text-center mt-3 fs-4 mb-3 mt-5
          ">Select role to continue...</p>
              {
                error.length !=0 && (
                  <p className='text-danger fs-5' style={{fontFamily:"sans-serif"}}>
                    {error}
                  </p>
                )
              }
            <p
              className="text-danger fs-5"
              style={{ fontFamily: "sans-serif" }}
            >
            </p>
          
          <div className='d-flex role-radio py-3 justify-content-center'>

            <div className="form-check me-4 fs-2">
              <input type="radio" name="role" id="author" value="author" className="form-check-input" onChange={onSelectRole} />
              <label htmlFor="author" className="form-check-label">Author</label>
            </div>
            <div className="form-check fs-2">
              <input type="radio" name="role" id="user" value="user" className="form-check-input" onChange={onSelectRole} />
              <label htmlFor="user" className="form-check-label">User</label>
            </div>
          </div>
        </div>


       
      }
    </div>
  )
}

export default home