import { Link } from "wouter";
import { PageShell } from "@/components/layout/PageShell";
import { getPageMeta } from "@/lib/siteRoutes";
import { AUTHOR } from "@shared/author";
import { CONTACT, PARENT_ORG, SOURCE_REPO_URL } from "@shared/site";

const META = getPageMeta("/about")!;

export default function About() {
  return (
    <PageShell
      path="/about"
      title={META.title}
      description={META.description}
      h1="About SafePass.pro"
      intro={
        <p>
          SafePass.pro is a small set of free password tools that run entirely in your browser. It is built and
          maintained by {AUTHOR.name} at {PARENT_ORG.name}.
        </p>
      }
      breadcrumbs={[{ label: "About" }]}
      body={
        <>
          <h2>Why it exists</h2>
          <p>
            Most online password generators work fine, but you can&apos;t tell what happens to the password after you
            click. SafePass.pro is built so you don&apos;t have to trust us: passwords, passphrases, PINs and
            developer secrets are created on your device with the browser&apos;s Web Crypto API and are never sent to
            our server. The code is open source, so you can check that for yourself:{" "}
            <a href={SOURCE_REPO_URL} target="_blank" rel="noopener noreferrer">
              view the source on GitHub
            </a>
            .
          </p>
          <h2>How it works</h2>
          <p>
            The breach check uses Have I Been Pwned&apos;s k-anonymity API: only the first five characters of a SHA-1
            hash leave your device. The details are on the <Link href="/how-it-works">how it works</Link> page.
          </p>
          <h2>How it is funded</h2>
          <p>
            The tools are free and will stay free. The site may earn a commission if you sign up for a paid password
            manager through a link on our{" "}
            <Link href="/best-free-password-managers">password manager guide</Link>; any such link is labelled.
            We don&apos;t sell data, and there is nothing to sell: we never see what you generate.
          </p>
          <h2>Get in touch</h2>
          <p>
            Found a bug or a security issue? Email{" "}
            <a href={`mailto:${CONTACT.security}`}>{CONTACT.security}</a>. Want the generator on your own site? Use
            the free <Link href="/embed-password-generator">embeddable widget</Link>.
          </p>
        </>
      }
    />
  );
}
