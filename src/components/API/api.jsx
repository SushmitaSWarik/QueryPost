import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

// to fetch the data
// export const fetchPosts = () => {
//   return api.get("/posts");
// };

// FETCH data
export const fetchPosts =async (pageNumber) => {  //getting pageNumber as parameter
    const res = await api.get(`/posts?_start=${pageNumber}&_limit=3`);
    return res.status === 200 ? res.data : [];
};

// Fetches Individual Post
export const fetchIndPost = async (id) => {
  try {
    const res = await api.get(`/posts/${id}`);
    return res.status === 200 ? res.data : [];
  }
  catch (error) {
    console.log(error)
  }
}

// pagination
// https://jsonplaceholder.typicode.com/posts?_start=1&_limit=3


// tO DELETE THE POST
export const deletePost = (id) => { //accepts id parameter
  return api.delete(`/posts/${id}`);
}

// // tO UPDATE the Post
// export const updatePost = (id) => { 
//   return api.patch(`/posts/${id}`, {title : "I have updated"});
// }

// UPDATE Post
export const updatePost = (id, updatedData) => {
  return api.patch(`/posts/${id}`, updatedData);
};

// CREATE Post
export const createPost = (newPost) => {
  return api.post("/posts", newPost);
};