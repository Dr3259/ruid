import { ContactForm } from './contact-form';

export default function ContactPage() {
  return (
    <div>
      <div className="container mx-auto max-w-2xl px-4 md:px-6 py-20 lg:py-28">
        <div className="text-center mb-12">
          <h1 className="text-5xl lg:text-6xl font-bold">保持联系</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            有疑问、建议，或者只是想打个招呼？请给我留言。
          </p>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
