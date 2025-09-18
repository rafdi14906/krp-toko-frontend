import Swal, { SweetAlertIcon, SweetAlertPosition } from "sweetalert2";

type AlertOptions = {
  title: string;
  text?: string;
  icon?: SweetAlertIcon;
  confirmButtonText?: string;
  cancelButtonText?: string;
  showCancelButton?: boolean;
};

type ToastOptions = {
  title: string;
  text?: string;
  icon?: SweetAlertIcon;
  position?: SweetAlertPosition;
  showConfirmButton?: boolean;
  timer?: number;
  timerProgressBar?: boolean,
  // didOpen: (toast) => {
  //   toast.onmouseenter = Swal.stopTimer;
  //   toast.onmouseleave = Swal.resumeTimer;
  // }
}
const baseToast = Swal.mixin({
  toast: true,
  position: "bottom-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  }
})

export const showAlert = (options: AlertOptions) => {
  return Swal.fire({
    confirmButtonColor: "#00a0e9",
    cancelButtonColor: "#d33",
    ...options,
  });
};

export const showToast = (options: ToastOptions) => {
  const Toast = Swal.mixin({
    toast: true,
    position: "bottom-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.onmouseenter = Swal.stopTimer;
      toast.onmouseleave = Swal.resumeTimer;
    }
  })
  Toast.fire({
    ...options,
  })
}

export const toastSuccess = (options: ToastOptions) => {
  baseToast.fire({
    customClass: {
      popup: "swal2-toast-success"
    },
    icon: "success",
    ...options,
  })
}

export const toastWarning = (options: ToastOptions) => {
  baseToast.fire({
    customClass: {
      popup: "swal2-toast-warning"
    },
    icon: "warning",
    ...options,
  })
}

export const toastDanger = (options: ToastOptions) => {
  baseToast.fire({
    customClass: {
      popup: "swal2-toast-danger"
    },
    icon: "error",
    timer: 0,
    timerProgressBar: false,
    ...options,
  })
}

export const confirmDelete = (moduleName: string, itemName: string) => {
  return Swal.fire({
    title: "Apakah Anda yakin?",
    text: `${moduleName} "${itemName}" akan dihapus dan tidak bisa dikembalikan!`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, hapus!",
    confirmButtonColor: "#00a0e9",
    cancelButtonText: "Batal",
    cancelButtonColor: "#ff3d00",
  });
};
