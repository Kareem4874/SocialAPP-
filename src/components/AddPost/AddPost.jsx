import React, { useState } from 'react'
import { useContext } from 'react'
import { PostContext } from '../PostContext/PostContext'

export default function AddPost({callback}){

    let [loading, setLoading] = useState(false);
    let {createPost} = useContext(PostContext);

    async function formSubmitHandler(e){
        e.preventDefault();
        setLoading(true);
        
        let formdata = new FormData();
        let body = e.target.body.value;
        let image = e.target.image.files[0];
        formdata.append("body", body);
        formdata.append("image", image);
        let response = await createPost(formdata);
        console.log(response);
        callback()
        setLoading(false);
    }

    
      return (
    <>
    <div className="container mx-auto">
        <h1 className="font-bold text-blue-700 text-center text-5xl my-3" style={{ fontFamily: "'DynaPuff', system-ui" }}>Add Post </h1>
        <div className=" w-1/2 mx-auto flex justify-center items-center">
            <div className="w-full">
                <form onSubmit={(e)=>formSubmitHandler(e)}>
                    <input name='body' type="text" placeholder="Add Your Post ..." className="input input-primary w-full my-3 shadow-xl p-6" />
                    <input name='image' accept="image/*" type="file" className="input input-primary w-full my-3 shadow-xl " />
                    {loading ? <p  className="w-2/2 btn btn-primary my-7">Loading...</p> : <button type="submit" className="w-2/2 btn btn-primary my-7">Add Post</button>}
                </form>
            </div>
        </div>
    </div>

    </>
  )
}
