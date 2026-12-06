import { ToastContainer, cssTransition } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./ToastConfig.css";

const SlideFade = cssTransition({
  enter: "toast-slide-fade-enter",
  exit: "toast-slide-fade-exit",
  duration: [150, 150], // [enter, exit] in ms
  collapse: false,
  appendPosition: false,
});

export default function ToastConfig() {
  return (
    <ToastContainer
      position="top-center"
      autoClose={3000}
      hideProgressBar={true}
      newestOnTop
      closeButton={false}
      closeOnClick
      pauseOnHover
      draggable={false}
      transition={SlideFade}
      theme="dark"
    />
  );
}
