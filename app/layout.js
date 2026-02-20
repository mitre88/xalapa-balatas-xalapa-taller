import './globals.css';

export const metadata = {
  title: 'Balatas Xalapa Taller',
  description: 'Sitio informativo de Balatas Xalapa Taller en Xalapa.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
