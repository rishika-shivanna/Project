import emailjs from '@emailjs/browser';

export const sendContactEmail = async (data) => {
  const { fullName, email, phone, message, submittedAt } = data;

  const templateParams = {
    full_name: fullName,
    email,
    phone,
    message,
    submitted_at: submittedAt,
  };

  // EmailJS example
  return emailjs.send(
    'service_513vgdg',
    'template_ykqml3i',
    templateParams,
    'Njd3OUxncMZDrg_Me'
  );
};
