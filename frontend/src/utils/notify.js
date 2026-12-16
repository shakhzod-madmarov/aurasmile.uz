const showToast = async (level, message) => {
  try {
    const { toast } = await import("react-toastify");
    toast[level](message);
  } catch {
    // Fallback cleanly if chunk fails offline
  }
};

export const notify = {
  success: (message) => showToast("success", message),
  error: (message) => showToast("error", message),
};
