import { useState, useEffect } from "react";
import Spinner from "../components/Spinner";
import Product from "../components/Product";
import { useDispatch, useSelector } from "react-redux";
import { getProduct } from "../services/operations/getProduct";

const Home = () => {
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);

  async function fetchProductData() {
    setLoading(true);
    try {
      const data = await dispatch(getProduct(token));
      setPosts(data); 
      console.log("data in home", data); 
    } catch (error) {
      console.log("Error aagya ji:", error);
      setPosts([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchProductData();
  }, []);

  return (
    <div>
      {loading ? (
        <Spinner />
      ) : posts.length > 0 ? (
        <div className="grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl p-2 mx-auto gap-5 min-h-[80vh]">
          {posts.map((post) => (
            <Product key={post._id || post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center min-h-[80vh]">
          <p>No Data Found</p>
        </div>
      )}
    </div>
  );
};

export default Home;
