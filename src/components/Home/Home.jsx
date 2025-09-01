import React  from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { useContext } from 'react'
import { PostContext } from '../PostContext/PostContext'
import PostCard from '../PostCard/PostCard'
import Loader from '../Loader/Loader'
import { useQueryClient } from '@tanstack/react-query'
import AddPost from '../AddPost/AddPost'

export default function Home() {
  let [posts, setPosts] = useState([]);
  let {getAllPost} = useContext(PostContext);
  let [loading, setLoading] = useState(true);


  

  async function getPosts()
  {
    let response = await getAllPost();
    console.log(response);
    setPosts(response);
    setLoading(false);
  }

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <>
    {loading ? <Loader/> : <div className="container mx-auto">
      <div className="flex justify-center items-center">
        <div className="w-full">
          <AddPost callback={getPosts}/>
        {posts.map((post) => (<PostCard key={post?._id} post={post} />))}
        </div>
      </div>
    </div>}
    </>
  )
}
