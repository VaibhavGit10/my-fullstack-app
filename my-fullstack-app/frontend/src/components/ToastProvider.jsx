import React from "react";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

export const showToast = (msg, opts = {}) => toast(msg, opts);

export default function ToastProvider() {
  return <ToastContainer position="top-right" autoClose={3000} />;
}
