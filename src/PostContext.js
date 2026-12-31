import { createContext, useState, useContext } from "react";
import { faker } from "@faker-js/faker";

function createRandomPost() {
  return {
    title: `${faker.hacker.adjective()} ${faker.hacker.noun()}`,
    body: faker.hacker.phrase(),
  };
} 

// 1) CREATE A CONTEXT
const PostContext = createContext();

function PostProvider({children}) {
  const [posts, setPosts] = useState(() =>
      Array.from({ length: 30 }, () => createRandomPost())
    );
    const [searchQuery, setSearchQuery] = useState("");
  
    // Derived state. These are the posts that will actually be displayed
    const searchedPosts =
      searchQuery.length > 0
        ? posts.filter((post) =>
          
            `${post.title} ${post.body}`
              .toLowerCase()
  // Check if the search query is included in the title or body of the post. if yes return true else return false
              .includes(searchQuery.toLowerCase())
          )
        : posts;
  
    function handleAddPost(post) {
      setPosts((posts) => [post, ...posts]);
    }
  
    function handleClearPosts() {
      setPosts([]);
    }
    
    return (
       //  2) PROVIDE VALUE TO CHILD COMPONENTS  
      <PostContext.Provider value={{
         posts: searchedPosts,
         onAddPost: handleAddPost,
         onClearPosts: handleClearPosts,
         searchQuery,
        setSearchQuery,
       }}
       >
        {children}
      </PostContext.Provider>
     );
 }

 // Custom Hook
function usePosts() {
  const context = useContext(PostContext);
  if (context === undefined) {
    throw new Error("usePosts must be used within a PostProvider");
  }
  return context;
}

export { PostProvider, usePosts };

export function convertToEmoji (CountryCode) {
  const codePoints = CountryCode
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}