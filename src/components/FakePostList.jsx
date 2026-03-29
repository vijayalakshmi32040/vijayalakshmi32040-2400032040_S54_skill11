import { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {

  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState("all");

  const fetchPosts = () => {

    axios
      .get("https://dummyjson.com/posts")
      .then((response) => {

        setPosts(response.data.posts);

      })
      .catch((error) => {

        console.error(error);

      });

  };

  useEffect(() => {

    fetchPosts();

  }, []);

  const filteredPosts =
    category === "all"
      ? posts
      : posts.filter(
          (post) =>
            post.userId.toString() === category
        );

  return (

    <div>

      <h2>Fake API Posts</h2>

      <button onClick={fetchPosts}>
        Refresh
      </button>

      <br /><br />

      <select
        onChange={(e) =>
          setCategory(e.target.value)
        }
      >

        <option value="all">
          All Users
        </option>

        {posts.length > 0 &&
          [...new Set(posts.map(post => post.userId))].map(id => (

            <option key={id} value={id}>
              User {id}
            </option>

          ))
        }

      </select>

      <hr />

      {filteredPosts.map((post) => (

        <div key={post.id}>

          <h4>{post.title}</h4>
          <p>{post.body}</p>

          <hr />

        </div>

      ))}

    </div>

  );

}

export default FakePostList;