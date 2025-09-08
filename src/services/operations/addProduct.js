import toast from "react-hot-toast";
import { setLoading } from "../../Slices/authSlice";
import { apiConnector } from "../apiconnector";
import { endpoints } from "../apis";
const { ADD_PRODUCT_API } = endpoints;

// ---------------- ADD PRODUCT ----------------

export function addProduct(productData, navigate, token) {
  return async (dispatch) => {
    const toastId = toast.loading("Adding product...");
    dispatch(setLoading(true));
    try {
      const response = await apiConnector(
        "POST",
        ADD_PRODUCT_API,
        productData,   // <-- FormData hona chahiye
        {
          Authorization: `Bearer ${token}`, // yaha sirf token bhejna
          // "Content-Type": hata do
        }
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      toast.success("Product added successfully");
      navigate("/");
    } catch (error) {
      console.error("ADD PRODUCT API ERROR:", error);
      toast.error(error.response?.data?.message || "Failed to add product");
    }
    dispatch(setLoading(false));
    toast.dismiss(toastId);
  };
}
