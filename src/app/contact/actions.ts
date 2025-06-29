'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2, { message: '姓名至少需要 2 个字符。' }),
  email: z.string().email({ message: '请输入有效的电子邮箱地址。' }),
  message: z.string().trim().min(10, { message: '留言至少需要 10 个字符。' }),
});

export type FormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
  success: boolean;
};

export async function submitContactForm(prevState: FormState, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: '请修正以下错误。',
      success: false,
    };
  }
  
  // In a real application, you would send an email here.
  // For this example, we'll just log the data.
  console.log('New contact form submission:');
  console.log('Name:', validatedFields.data.name);
  console.log('Email:', validatedFields.data.email);
  console.log('Message:', validatedFields.data.message);

  return {
    message: '感谢您的留言！我会尽快回复您。',
    errors: {},
    success: true,
  };
}
