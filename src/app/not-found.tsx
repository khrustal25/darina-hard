import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <Container className="py-24 lg:py-36">
      <p className="text-[11px] tracking-[0.28em] text-taupe uppercase">404</p>
      <h1 className="mt-5 font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.92] font-light text-graphite uppercase">
        Страница
        <br />
        не найдена
      </h1>
      <p className="mt-6 max-w-md text-sm leading-7 text-taupe">
        Адрес не совпадает ни с одним разделом студии.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-12 items-center text-[11px] tracking-[0.16em] text-graphite uppercase underline decoration-oak/60 underline-offset-4"
      >
        На главную
      </Link>
    </Container>
  );
}
