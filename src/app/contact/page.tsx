import { ContactForm } from './contact-form';

export default function ContactPage() {
  return (
    <div className="py-12">
      <div className="container mx-auto max-w-2xl bg-content-background rounded-lg shadow-sm py-20 lg:py-28 px-8 md:px-12">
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
