import { LoginView } from "@/ruangbaik-ui";
import { demoLogin } from "./actions";

export const metadata = { title: "Masuk" };

export default function LoginPage() {
  return (
    <LoginView
      action={demoLogin}
      appName="Ruang Baik UI"
      headline="Satu tampilan,"
      headlineAccent="baik bersama."
      description="Contoh halaman login yang sama untuk Admin, GA, HCM, dan Neraca Ruang Baik."
    />
  );
}
