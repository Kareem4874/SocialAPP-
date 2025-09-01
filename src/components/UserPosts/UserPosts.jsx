import { useContext, useEffect, useState } from "react";
import { PostContext } from "../PostContext/PostContext";
import PostCard from "../PostCard/PostCard";
import Loader from "../Loader/Loader";
import AddPost from "../AddPost/AddPost";


export default function UserPosts() {
  let {getUserPostById , getUserdataById} = useContext(PostContext);
  let [userPost, setUserPost] = useState([]);
  let [loading, setLoading] = useState(true);

  async function getUserPost() {
    let response = await getUserdataById();
    let userPost = await getUserPostById(response._id);
    console.log(userPost, "userPost");
    setUserPost(userPost);
    setLoading(false);
    }

  useEffect(() => {
    getUserPost();
  }, []);


  return (
    <>
    {loading ? <Loader/> :<> 
    <h1 className="font-bold text-blue-700 text-center text-5xl my-3" style={{ fontFamily: "'DynaPuff', system-ui" }}>User Posts </h1>
    <AddPost callback={getUserPost}/>
    <div className="container mx-auto">
      <div className="flex justify-center items-center">
        <div className="w-full">
        {userPost.map((post) => (<PostCard callback={getUserPost} key={post?._id} post={post} />))}
        </div>
      </div>
    </div>
    </>}
    </>
  )
}