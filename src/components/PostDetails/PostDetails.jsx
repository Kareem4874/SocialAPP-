import React from 'react'
import { useParams } from 'react-router-dom'
import { useContext } from 'react'
import { PostContext } from '../PostContext/PostContext'
import Loader from '../Loader/Loader'
import PostCard from '../PostCard/PostCard'
import { useEffect } from 'react'
import { useState } from 'react'
export default function PostDetails() {

    let {id} = useParams();
    console.log(id);

    let {getPostById} = useContext(PostContext);
    let [singlePost, setSinglePost] = useState(null);
    let [loading, setLoading] = useState(true);

    async function getPost(id)
    {
        let response = await getPostById(id);
        console.log(response);
        setSinglePost(response);
        setLoading(false);
    }

    useEffect(() => {
        getPost(id);
    }, []);
    return (
        <>
        {loading ? <Loader/> : 
            <div className="container mx-auto">
            <div className="flex">
                <PostCard post={singlePost}/>
            </div>
            </div>
            }
        </>
    )
}      
