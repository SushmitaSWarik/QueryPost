import { useQuery } from "@tanstack/react-query";
import { fetchIndPost } from "../API/api";
import { NavLink, useParams } from "react-router-dom";

const FetchIndividual = () => {
  // to get id from url
  const { id } = useParams();

  // useQuery hook
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["posts",id], //here -> id - is called as query keys
    queryFn: () => fetchIndPost(id), //to pass arg, we need to use arrow function
  });

  console.log(data);

  if (isPending) return <p>Loading......</p>;
  if (isError) return <p>{error}Something went wrong</p>;

  return (
    // <div>
    //   <ul>
    //     <h1>Post Details number { id}</h1>
    //     <li>
    //       <p>ID : {data.id}</p>
    //       <p>Title : {data.title}</p>
    //       <p>Body : {data.body}</p>
    //     </li>
    //     </ul>
    //     <NavLink to="/rq"><button>Go back</button></NavLink>
    // </div>

    <div className="bg-white shadow-lg rounded-xl p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-blue-600">Post #{id}</h1>

      <p className="mb-2">
        <strong>ID:</strong> {data.id}
      </p>
      <p className="mb-2">
        <strong>Title:</strong> {data.title}
      </p>
      <p className="mb-4">
        <strong>Body:</strong> {data.body}
      </p>

      <NavLink to="/rq">
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Go Back
        </button>
      </NavLink>
    </div>
  );
};

export default FetchIndividual;
