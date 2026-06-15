export default async function sendFormViaSubmit(
  formElement,
  feedbackElement,
  submitBtn,
) {
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Отправка...';
  submitBtn.disabled = true;

  const formData = new FormData(formElement);
  const data = Object.fromEntries(formData.entries());

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  try {
    const response = await fetch(
      `${API_URL}/api/send-mail`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (result.success) {
      feedbackElement.innerHTML =
        '<span style="color:#2c8f7c;">✅ Спасибо! Ваша заявка отправлена. Наш специалист свяжется с вами.</span>';
      formElement.reset();
      return true;
    } else {
      throw new Error(result.error || "Ошибка при отправке");
    }
  } catch (error) {
    console.error("Ошибка отправки:", error);
    feedbackElement.innerHTML =
      '<span style="color:#e06c4e;">❌ Ошибка. Пожалуйста, попробуйте позже или позвоните нам.</span>';
    return false;
  } finally {
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    setTimeout(() => {
      feedbackElement.innerHTML = "";
    }, 6000);
  }
}
