import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/**
 * Deferred ToastContainer chunk loaded after initial hydration to keep ReactToastify JS/CSS off the critical path.
 */
export const LazyToaster = () => (
  <ToastContainer position="top-right" autoClose={4000} hideProgressBar={false} theme="light" />
);

export default LazyToaster;
