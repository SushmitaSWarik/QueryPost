import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  deletePost,
  fetchPosts,
  updatePost,
  createPost,
} from "../components/API/api";

import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";

const FetchRQ = () => {
  const [pageNumber, setPageNumber] = useState(0);
  const [editPost, setEditPost] = useState(null);
  const [newPost, setNewPost] = useState({ title: "", body: "" });

  // this gives access to React Query cache (memory), Used to update UI instantly (without refetch)
  const queryClient = useQueryClient();

  //  FETCH POSTS
  //  useQuery hook
  const {
    data = [],
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["posts", pageNumber], //Unique key, Changes when page changes → triggers refetch
    queryFn: () => fetchPosts(pageNumber),
    placeholderData: keepPreviousData, //Keep previous data while loading next page,No flicker, Old data stays until new data loads

    // gcTime: 11000, //11sec - cache time - data stays in cache for 11sec - after specified time it is garbage collected
    staleTime: 10000, //10 sec - for 10 sec data remains fresh, after 10sec data is considered stale. No refetch during this time
    // refetchInterval: 10000, //after every 10 second it fetches the data.
    // refetchIntervalInBackground: true,  //to ftech data at regular interval even if that tab is closed
  });

  //  DELETE
  const deleteMutation = useMutation({
    mutationFn: deletePost,
    // To delete on UI / local cache memory
    // onSuccess runs when mutation is succesful(when successfully deleted - onSuccess runs)
    onSuccess: (_, id) => {
      console.log(id); // _ ->api response(ignored), id->deleted id
      // to delte from local cache memory we need to use useQueryClient, Used to manually update cached data
      queryClient.setQueryData( 
        ["posts", pageNumber],(old = []) => old.filter(post => post.id !== id), //
      );
    },
  });

  //  UPDATE
  const updateMutation = useMutation({
    mutationFn: ({ id, updatedData }) => updatePost(id, updatedData), //this function runs when mutation is trigered
    // To update on UI / local cache memory
    onSuccess: (res, variables) => {
      //res->api response, variables->what is passed to mutate
      const { id } = variables;

      queryClient.setQueryData(["posts", pageNumber], (old = []) =>
        old.map(post => (post.id === id ? { ...post, ...res.data } : post)),
      );

      // reset form
      setEditPost(null); //Exit edit mode
      setNewPost({ title: "", body: "" }); //Clear input fields
    },
  });

  //  CREATE
  const createMutation = useMutation({
    mutationFn: createPost, //trigered when mutate 

    onSuccess: (res) => { 
      queryClient.setQueryData(["posts", pageNumber], (old = []) => [
        res.data,
        ...old,
      ]);

      setNewPost({ title: "", body: "" }); //empty's input field
    },
  });

  // SUBMIT
  const handleSubmit = () => {
    if (!newPost.title || !newPost.body) return; // if input is empty, then return

    if (editPost) {
      updateMutation.mutate({
        id: editPost.id,
        updatedData: newPost,
      });
    } else {
      createMutation.mutate(newPost);
    }
  };

  if (isPending) return <p className="text-center mt-10">Loading...</p>;
  if (isError)
    return <p className="text-center text-red-500">{error.message}</p>;

  return (
    <div className="min-h-screen  p-6">
      {/* HEADER */}
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        React Query CRUD
      </h1>

      {/* FORM */}
      <div className="backdrop-blur-lg bg-white/70 shadow-xl rounded-2xl p-6 max-w-xl mx-auto mb-10 border border-white/30">
        <h3 className="text-xl font-semibold mb-4 text-indigo-600 text-center">
          {editPost ? "Edit Post" : "Add New Post"}
        </h3>

        <input
          className="w-full p-3 mb-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Enter title..."
          value={newPost.title}
          onChange={e => setNewPost({ ...newPost, title: e.target.value })}
        />

        <textarea
          className="w-full p-3 mb-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Enter description..."
          value={newPost.body}
          onChange={e => setNewPost({ ...newPost, body: e.target.value })}
        />

        <div className="flex justify-center gap-4">
          <button
            onClick={handleSubmit}
            className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white px-6 py-2 rounded-lg shadow hover:scale-105 transition"
          >
            {editPost ? "Update" : "Add"}
          </button>

          {editPost && (
            <button
              onClick={() => {
                setEditPost(null);
                setNewPost({ title: "", body: "" });
              }}
              className="bg-gray-300 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/*  POSTS Display */}
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map(({ id, title, body }) => (
          <li
            key={id}
            className="bg-white/80 backdrop-blur-md shadow-lg rounded-2xl p-5 border border-white/30 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
          >
            <NavLink to={`/rq/${id}`}>
              <span className="text-xs text-gray-400">#{id}</span>

              <h3 className="text-lg font-bold text-indigo-600 mt-2">
                {title}
              </h3>

              <p className="text-gray-600 text-sm mt-2 line-clamp-3">{body}</p>
            </NavLink>

            <div className="flex justify-between mt-5">
              {/* Delete */}
              <button
                onClick={() => deleteMutation.mutate(id)}
                className="bg-red-500 text-white px-4 py-1 rounded-full hover:bg-red-600 transition"
              >
                Delete
              </button>

              {/* Edit */}
              <button
                onClick={() => {
                  setEditPost({ id, title, body });
                  setNewPost({ title, body });
                }}
                className="bg-yellow-400 px-4 py-1 rounded-full hover:bg-yellow-500 transition"
              >
                Edit
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* PAGINATION */}
      <div className="flex justify-center items-center gap-6 mt-12">
        <button
          onClick={() => setPageNumber(prev => Math.max(prev - 3, 0))}
          disabled={pageNumber === 0}
          className="px-5 py-2 bg-gray-800 text-white rounded-full disabled:opacity-40 hover:bg-gray-700 transition"
        >
          ⬅ Prev
        </button>

        <span className="font-semibold text-lg text-gray-700">
          Page {pageNumber / 3 + 1}
        </span>

        <button
          onClick={() => setPageNumber(prev => prev + 3)}
          className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-500 transition"
        >
          Next ➡
        </button>
      </div>
    </div>
  );
};

export default FetchRQ;



