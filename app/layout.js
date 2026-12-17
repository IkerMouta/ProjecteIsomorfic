import './globals.css';

export const metadata = {
    title: 'Projecte Isomòrfic',
    description: 'Planificador d\'estudi'
};

export default function RootLayout({ children }) {
    return (
        <html lang="ca">
            <body>
                {children}
            </body>
        </html>
    );
}