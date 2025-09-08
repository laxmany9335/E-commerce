import toast from "react-hot-toast";
import { setLoading } from "../../Slices/authSlice";
import { apiConnector } from "../apiconnector";
import { endpoints } from "../apis";
const { GET_PRODUCT_API } = endpoints;

// ---------------- GET PRODUCT ----------------

export function getProduct(token) {
  return async (dispatch) => {
    const toastId = toast.loading("Fetching product...");
    dispatch(setLoading(true));
    try {
      const response = await apiConnector(
        "GET",
        GET_PRODUCT_API,
        null,
        {
          Authorization: `Bearer ${token}`,
        }
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }
            toast.success("Product fetched successfully");
            console.log("first",response.data.data.products);
        return response.data.data.products;
       
    } catch (error) {
      console.error("GET PRODUCT API ERROR:", error);
      toast.error(error.response?.data?.message || "Failed to fetch product");
    }
  finally{  dispatch(setLoading(false));
    toast.dismiss(toastId);}
  };
}
