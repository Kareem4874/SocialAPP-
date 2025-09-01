import axios from "axios";
import { createContext } from "react";
import { toast } from "react-hot-toast";

export let PostContext = createContext();

export function PostContextProvider({ children }) {
    let headers = {
        token: localStorage.getItem("userToken"),
    };

    async function getAllPost() {
        try {
          let { data } = await axios.get(
            "https://linked-posts.routemisr.com/posts?limit=50",
            { headers }
          );
          return data?.posts    
        } catch (error) {
          console.log(error);
          return []; 
        }
      }
      
      

    async function getPostById(id) {
        try {
            let { data } = await axios.get(
                `https://linked-posts.routemisr.com/posts/${id}`,
                { headers }
            );
            return data.post;
        } catch (error) {
            console.log(error);
        }
    }

    async function getUserdataById() {
        try {
            let { data } = await axios.get(
                `https://linked-posts.routemisr.com/users/profile-data`,
                { headers }
            );
            return data.user;
        } catch (error) {
            console.log(error);
        }
    }


    async function getUserPostById(id) {
        try {
            let { data } = await axios.get(
                `https://linked-posts.routemisr.com/users/${id}/posts?limit=2`,
                { headers }
            );
            return data.posts;
        } catch (error) {
            console.log(error);
        }
    }


    async function createComment(body) {
        try {
            let { data } = await axios.post(
                `https://linked-posts.routemisr.com/comments`,body,

                { headers }
            );
            toast.success("Comment added successfully");
            return data.comments;
        } catch (error) {
            console.log(error);
            toast.error("Comment added failed");
        }
    }

    async function createPost(formdata) {
        try {
            let { data } = await axios.post(
                `https://linked-posts.routemisr.com/posts`,formdata,
                { headers }
            );
            toast.success("Post added successfully");
            return data.post;
        } catch (error) {
            console.log(error);
            toast.error("Post added failed");
        }
    }



    async function DeletePost(id) {
        try {
            let { data } = await axios.delete(
                `https://linked-posts.routemisr.com/posts/${id}`,
                { headers }
            );
            toast.success("Post deleted successfully");
            console.log(data, "Deleted");
            // return data.post;
        } catch (error) {
            console.log(error);
            toast.error("Post deleted failed");
        }
    }


    
    return (
        <PostContext.Provider value={{ getAllPost , getPostById , getUserdataById , getUserPostById , createComment, createPost , DeletePost }}>
            {children}
        </PostContext.Provider> 
    );
}