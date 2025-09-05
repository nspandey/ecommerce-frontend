import { ThemeProvider } from "next-themes";
import { DefaultSeo } from "next-seo";
import Layout from "../components/Layout";
import LiveChat from "../components/LiveChat";
import "../styles/globals.css";
import { AuthProvider } from "../context/AuthContext";

export default function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider attribute="class">
      <AuthProvider>
        <Layout>
          <DefaultSeo
            title="Best Online Shopping Store | YourBrand"
            description="Shop the latest products with great deals. Fast shipping & secure payments."
            openGraph={{
              type: "website",
              locale: "en_US",
              url: "https://yourwebsite.com",
              siteName: "YourBrand",
            }}
            twitter={{
              handle: "@yourbrand",
              site: "@yourbrand",
              cardType: "summary_large_image",
            }}
          />
          <Component {...pageProps} />
          <LiveChat /> {/* Add Live Chat to All Pages */}
        </Layout>
      </AuthProvider>
    </ThemeProvider>
  );
}
