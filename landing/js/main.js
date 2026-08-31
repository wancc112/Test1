/* ===== 智记 · 智能会议记录助手 - 交互脚本 ===== */

// 报名表单提交处理
const registerForm = document.getElementById('register-form');

if (registerForm) {
  registerForm.addEventListener('submit', function (event) {
    event.preventDefault(); // 阻止默认表单提交（无后端）

    // 获取表单数据并做基础校验
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (!name || !email || !phone) {
      alert('请完整填写姓名、邮箱与手机号后再提交');
      return;
    }

    // 邮箱格式基础校验
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailReg.test(email)) {
      alert('请输入有效的邮箱地址');
      return;
    }

    alert('报名成功，我们将在 24 小时内联系您');

    // 重置表单，方便再次填写
    registerForm.reset();
  });
}