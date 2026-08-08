// ============================================
// จัดการสถานะการล็อกอิน (แทนที่ session ฝั่ง PHP เดิม)
// เก็บข้อมูลผู้ใช้ที่ล็อกอินไว้ใน localStorage ของเบราว์เซอร์
// ============================================

function jcCurrentUser() {
    const raw = localStorage.getItem("jc_user");
    return raw ? JSON.parse(raw) : null;
}

function jcSetCurrentUser(user) {
    localStorage.setItem("jc_user", JSON.stringify(user));
}

// เรียกใช้ในหน้าที่ต้องล็อกอินก่อนถึงจะเข้าได้ (JobControl.html, addjob.html, index.html)
function jcRequireLogin() {
    if (!jcCurrentUser()) {
        window.location = "login.html";
        return;
    }
    // เช็คทันทีว่าบัญชีนี้ยังมีอยู่จริงในระบบไหม (เผื่อโดน admin ลบไปแล้ว)
    // แล้วคอยเช็คซ้ำเป็นระยะ ๆ ระหว่างที่เปิดหน้านี้ค้างไว้
    jcStartSessionWatch();
}

// เช็คสถานะบัญชีปัจจุบันกับฐานข้อมูลจริง ถ้าบัญชีถูกลบไปแล้วจะเด้งออกไปหน้า login ทันที
async function jcValidateSession() {
    const me = jcCurrentUser();
    if (!me) return;

    const { data, error } = await supabaseClient
        .from("users")
        .select("id, fullname, username, position")
        .eq("id", me.id)
        .maybeSingle();

    if (error) return; // อาจเป็นแค่ปัญหาเน็ตหลุดชั่วคราว ไม่ต้องเด้งออก

    if (!data) {
        localStorage.removeItem("jc_user");
        if (jcSessionWatchTimer) clearInterval(jcSessionWatchTimer);
        await jcAlertWarning("บัญชีของคุณถูกลบออกจากระบบโดยผู้ดูแลระบบ", "บัญชีถูกลบ");
        window.location = "login.html";
        return;
    }

    // sync ข้อมูลล่าสุด (เผื่อ admin เปลี่ยนตำแหน่งระหว่างนี้)
    jcSetCurrentUser({ id: data.id, fullname: data.fullname, username: data.username, position: data.position });
}

let jcSessionWatchTimer = null;
function jcStartSessionWatch(intervalMs = 8000) {
    jcValidateSession();
    if (jcSessionWatchTimer) clearInterval(jcSessionWatchTimer);
    jcSessionWatchTimer = setInterval(jcValidateSession, intervalMs);
}

async function jcLogout() {
    const confirmed = await jcConfirm("ต้องการออกจากระบบใช่หรือไม่?", "ออกจากระบบ", { confirmText: "ออกจากระบบ" });
    if (confirmed) {
        localStorage.removeItem("jc_user");
        window.location = "login.html";
    }
}

// เช็คว่าผู้ใช้ที่ล็อกอินอยู่เป็น admin หรือไม่ (ดูจากคอลัมน์ position ในตาราง users)
// หมายเหตุ: หน้า register.html เปิดให้สมัครได้แค่ตำแหน่ง Dev/Sale เท่านั้น
// ถ้าต้องการสร้างบัญชี admin ต้องเข้าไปแก้ position เป็น "Admin" ในตาราง users
// ผ่าน Supabase Table Editor เอง (ป้องกันไม่ให้ใครสมัคร admin เองผ่านหน้าเว็บ)
function jcIsAdmin() {
    const user = jcCurrentUser();
    return !!user && (user.position || "").toLowerCase() === "admin";
}
