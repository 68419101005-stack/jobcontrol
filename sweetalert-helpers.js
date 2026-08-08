// ============================================
// ฟังก์ชันช่วยเรียก SweetAlert2 ให้หน้าตาตรงกับธีมของระบบ
// ต้องโหลดไฟล์นี้หลัง SweetAlert2 CDN เสมอ
// ============================================

const jcSwalColors = {
    confirm: "#2563eb", // brand-500
    cancel: "#64748b",
    deny: "#dc2626"
};

// แจ้งข้อผิดพลาด
function jcAlertError(message, title) {
    return Swal.fire({
        icon: "error",
        title: title || "เกิดข้อผิดพลาด",
        text: message || "",
        confirmButtonColor: jcSwalColors.confirm
    });
}

// แจ้งเตือน (เช่น กรอกข้อมูลไม่ครบ)
function jcAlertWarning(message, title) {
    return Swal.fire({
        icon: "warning",
        title: title || "แจ้งเตือน",
        text: message || "",
        confirmButtonColor: jcSwalColors.confirm
    });
}

// แจ้งสำเร็จ (ปิดเองอัตโนมัติ)
function jcAlertSuccess(message, title) {
    return Swal.fire({
        icon: "success",
        title: title || "สำเร็จ",
        text: message || "",
        timer: 1300,
        showConfirmButton: false
    });
}

// กล่องยืนยันแบบ ใช่/ยกเลิก คืนค่า true ถ้ากดยืนยัน
async function jcConfirm(message, title, opts) {
    const result = await Swal.fire({
        icon: (opts && opts.icon) || "question",
        title: title || "ยืนยันการทำรายการ",
        text: message || "",
        showCancelButton: true,
        confirmButtonText: (opts && opts.confirmText) || "ยืนยัน",
        cancelButtonText: "ยกเลิก",
        confirmButtonColor: (opts && opts.danger) ? jcSwalColors.deny : jcSwalColors.confirm,
        cancelButtonColor: jcSwalColors.cancel,
        reverseButtons: true
    });
    return result.isConfirmed;
}

// Toast มุมบนขวา ใช้แจ้งผลแบบไม่บล็อกหน้าจอ (เช่น หลังลบ/แก้ไขสำเร็จ)
const jcToast = (typeof Swal !== "undefined") ? Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 2200,
    timerProgressBar: true,
    didOpen: (el) => {
        el.addEventListener("mouseenter", Swal.stopTimer);
        el.addEventListener("mouseleave", Swal.resumeTimer);
    }
}) : null;

function jcToastSuccess(message) {
    if (jcToast) jcToast.fire({ icon: "success", title: message });
}

function jcToastError(message) {
    if (jcToast) jcToast.fire({ icon: "error", title: message });
}
