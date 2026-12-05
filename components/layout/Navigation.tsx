import { Header } from './Header';
import { Footer } from './Footer';

export { Header as NavigationHeader, Footer as NavigationFooter };

export function Navigation() {
  return (
    <>
      <Header />
      <Footer />
    </>
  );
}