import type {ReactNode} from 'react';
import {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

const INSTALL_COMMAND = 'curl -fsSL https://raw.githubusercontent.com/KashifKhn/haft/main/install.sh | bash';
const PAGE_TITLE = 'The Spring Boot CLI for Java Developers';
const PAGE_DESCRIPTION = 'Haft is an open-source Spring Boot CLI for Java developers. Scaffold projects, generate CRUD resources, and manage dependencies from your terminal.';
const LAST_UPDATED = '2026-12-19';

const faqItems = [
  {
    question: 'What is Haft?',
    answer:
      'Haft is an open-source command-line tool for Spring Boot development. It bootstraps new projects with an interactive TUI wizard, generates CRUD resources, and manages dependencies throughout the life of a project.',
  },
  {
    question: 'Does it work offline?',
    answer:
      'Yes. It bundles the Spring Initializr metadata, so the interactive project wizard works without an internet connection after installation. Commands that fetch external data, such as upgrade checks, still need network access.',
  },
  {
    question: 'How does it differ from Spring Initializr?',
    answer:
      'Spring Initializr creates a new project and then stops. The CLI starts projects too, but it also generates CRUD code, manages dependencies, runs diagnostics, and keeps generating code that matches your existing architecture.',
  },
  {
    question: 'Is it free and open source?',
    answer:
      'Yes. It is released under the MIT License, and the source code is available on GitHub. You can inspect, modify, and distribute it under the terms of that license.',
  },
  {
    question: 'Which Java versions can it generate projects for?',
    answer:
      'It can generate projects for Java 17, 21, and 25, and it uses Java 21 as the default. The generated project then runs on the Java version you choose, with Maven or Gradle as the build tool.',
  },
];

function CopyButton({text}: {text: string}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        padding: '0.25rem',
        marginLeft: '0.5rem',
        color: 'inherit',
        opacity: 0.7,
        transition: 'opacity 0.2s',
      }}
      onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
      onMouseOut={(e) => e.currentTarget.style.opacity = '0.7'}
      title={copied ? 'Copied!' : 'Copy to clipboard'}
    >
      {copied ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
        </svg>
      )}
    </button>
  );
}

function HomepageHeader() {
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {PAGE_TITLE}
        </Heading>
        <div className="hero__subtitle">The Spring Boot CLI that Spring forgot to build</div>
        <p style={{maxWidth: '760px', margin: '1.25rem auto 0', fontSize: '1.1rem', lineHeight: 1.6}}>
          Haft is an open-source Spring Boot CLI for Java developers that scaffolds projects, generates CRUD
          resources, and manages dependencies from your terminal. It bundles Spring Initializr metadata, so the
          interactive wizard works offline after installation, and it is free to use under the MIT License. Read on
          for the feature list, comparison, and setup steps.
        </p>

        <div className={styles.buttons} style={{marginTop: '2rem'}}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/getting-started">
            Get Started
          </Link>
          <Link
            className="button button--secondary button--lg"
            style={{marginLeft: '1rem', backgroundColor: '#2d2a5e', color: '#f5f3ff', border: '2px solid #f5f3ff'}}
            href="https://github.com/KashifKhn/haft">
            GitHub
          </Link>
        </div>

        <div style={{marginTop: '2.5rem'}}>
          <div style={{marginBottom: '0.75rem', opacity: 0.9, fontSize: '0.9rem', color: '#f5f3ff'}}>Install with one command:</div>
          <div style={{
            backgroundColor: 'rgba(0,0,0,0.4)',
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            fontSize: '1rem',
            fontFamily: 'monospace',
            display: 'inline-flex',
            alignItems: 'center',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#f5f3ff',
            maxWidth: '100%',
            overflowX: 'auto',
          }}>
            <code style={{margin: 0, color: '#f5f3ff', background: 'transparent'}}>{INSTALL_COMMAND}</code>
            <CopyButton text={INSTALL_COMMAND} />
          </div>
        </div>

        <div style={{margin: '1.5rem auto 0', fontSize: '0.9rem', opacity: 0.85}}>
          By <Link to="/about" style={{color: '#f5f3ff', textDecoration: 'underline'}}>Kashif Khan</Link>
          {' · '}Last updated <time dateTime={LAST_UPDATED}>December 19, 2026</time>
        </div>
      </div>
    </header>
  );
}

function TableOfContents() {
  return (
    <section style={{padding: '1.5rem 0', borderBottom: '1px solid var(--ifm-color-emphasis-200)'}}>
      <div className="container">
        <nav aria-label="Table of contents">
          <strong>Table of contents</strong>
          <ul style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.5rem', listStyle: 'none', padding: 0, margin: '0.75rem 0 0'}}>
            <li><a href="#key-takeaways">Key takeaways</a></li>
            <li><a href="#what-is-haft">What is Haft?</a></li>
            <li><a href="#core-concepts">Core concepts</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#demo">Demo</a></li>
            <li><a href="#comparison">Why Haft?</a></li>
            <li><a href="#who-is-it-for">Who should use it?</a></li>
            <li><a href="#quick-start">Quick start</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#conclusion">Conclusion</a></li>
          </ul>
        </nav>
      </div>
    </section>
  );
}

function KeyTakeaways() {
  return (
    <section id="key-takeaways" style={{padding: '2.5rem 0'}}>
      <div className="container">
        <Heading as="h2">Key takeaways</Heading>
        <p style={{maxWidth: '820px'}}>
          Haft is a Spring Boot CLI for Java developers that handles project setup, CRUD code generation, and
          dependency management from the terminal. It works offline after installation and is released under the MIT
          License. Read on for the feature list, comparison, and setup steps.
        </p>
        <ul>
          <li><strong>What it is:</strong> an open-source CLI that handles Spring Boot project setup and code generation from the terminal.</li>
          <li><strong>Offline workflow:</strong> Spring Initializr metadata is bundled, so you can create projects without internet access.</li>
          <li><strong>Repeatable output:</strong> generate entities, repositories, services, controllers, and DTOs that follow your project architecture.</li>
          <li><strong>Free to use:</strong> released under the MIT License with the source code on GitHub.</li>
        </ul>
      </div>
    </section>
  );
}

function WhatIsHaft() {
  return (
    <section id="what-is-haft" style={{padding: '2.5rem 0'}}>
      <div className="container">
        <Heading as="h2">What is Haft?</Heading>
        <p style={{maxWidth: '820px'}}>
          Haft is a command-line tool for Java developers who build Spring Boot applications. It works as a lifecycle
          companion to Spring Initializr: you can bootstrap a new project, then keep using the tool to generate CRUD
          resources, add or remove dependencies, and maintain a consistent architecture across your codebase. Because
          the Spring Initializr metadata is bundled with the binary, the interactive wizard works offline after
          installation. In addition, the CLI reads your pom.xml or build.gradle file to detect build tools, Lombok,
          MapStruct, and validation, and then it adapts the generated code to your existing project structure. The
          result is one repeatable workflow that covers the first project setup and the everyday code generation that
          follows, which makes it a good fit for developers who prefer keyboard-driven tools and for teams that need
          consistent conventions across services.
        </p>
      </div>
    </section>
  );
}

function CoreConcepts() {
  return (
    <section id="core-concepts" style={{padding: '2.5rem 0'}}>
      <div className="container">
        <Heading as="h2">Core concepts</Heading>
        <Heading as="h3">Key terms</Heading>
        <dl style={{maxWidth: '820px', marginTop: '1rem'}}>
          <dt><strong>Spring Boot CLI</strong></dt>
          <dd>A command-line interface that creates and maintains Spring Boot projects without leaving your terminal.</dd>
          <dt><strong>Interactive TUI</strong></dt>
          <dd>A terminal user interface with search, category filters, and keyboard navigation for choosing project options.</dd>
          <dt><strong>Architecture detection</strong></dt>
          <dd>A scanner that reads your source tree and build file so generated files match your package layout and libraries.</dd>
          <dt><strong>Offline metadata</strong></dt>
          <dd>A bundled copy of the Spring Initializr catalog that lets the wizard run without a network connection.</dd>
        </dl>
        <Heading as="h3">How the workflow fits together</Heading>
        <p style={{maxWidth: '820px'}}>
          Start with the wizard to create the project, then use generation commands as new entities are added. Because
          the tool reads the same build file and source tree each time, generated classes stay aligned with your package
          layout, dependency choices, and naming patterns.
        </p>
      </div>
    </section>
  );
}

function Feature({title, description}: {title: string; description: ReactNode}) {
  return (
    <div className="col col--4">
      <div style={{padding: '1.5rem'}}>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

function HomepageFeatures() {
  return (
    <section id="features" style={{padding: '3rem 0'}}>
      <div className="container">
        <Heading as="h2" style={{textAlign: 'center', marginBottom: '1rem'}}>
          What can you do with Haft?
        </Heading>
        <p style={{textAlign: 'center', maxWidth: '760px', margin: '0 auto 2rem'}}>
          The CLI covers the work that starts after a project is created. Each command focuses on one task, and the
          commands share the same project detection so your generated code stays consistent.
        </p>
        <div className="row">
          <Feature
            title="Offline first"
            description="The tool bundles the Spring Initializr metadata; therefore, you can create and configure a project without an internet connection after installation."
          />
          <Feature
            title="Interactive TUI"
            description="The terminal wizard lets you search, filter, and choose dependencies with your keyboard. Because it supports back navigation, you can fix a mistake without restarting."
          />
          <Feature
            title="Code generation"
            description="Generate complete CRUD resources with a single command, including the entity, repository, service, controller, and DTOs that match your project."
          />
        </div>
        <div className="row">
          <Feature
            title="Smart defaults"
            description="Start with sensible defaults such as Java 21, a recent Spring Boot release, and YAML configuration. You can then override every option with flags when you need to."
          />
          <Feature
            title="Back navigation"
            description="Made a mistake in the wizard? Press Esc to return to the previous step instead of starting the entire configuration from the beginning."
          />
          <Feature
            title="Dependency search"
            description={<>Find any Spring starter instantly by pressing / in the dependency picker. According to the <Link to="/docs/why-haft">project documentation</Link>, the catalog covers more than 230 dependency shortcuts with descriptions and categories.</>}
          />
        </div>
      </div>
    </section>
  );
}

function DemoSection() {
  const demo400 = useBaseUrl('/img/demo-400.webp');
  const demo800 = useBaseUrl('/img/demo-800.webp');
  const demo1200 = useBaseUrl('/img/demo-1200.webp');

  return (
    <section id="demo" style={{padding: '4rem 0', backgroundColor: 'var(--ifm-background-surface-color)'}}>
      <div className="container">
        <Heading as="h2" style={{textAlign: 'center', marginBottom: '1rem'}}>
          See Haft in action
        </Heading>
        <p style={{textAlign: 'center', maxWidth: '760px', margin: '0 auto 2rem'}}>
          The animation below shows the interactive wizard and the resource generator at work. Notice how the wizard
          keeps every choice visible, while the generator writes a complete set of files for a new CRUD resource.
        </p>
        <figure style={{margin: 0}}>
          <div style={{display: 'flex', justifyContent: 'center'}}>
            <img
              src={demo1200}
              srcSet={`${demo400} 400w, ${demo800} 800w, ${demo1200} 1200w`}
              sizes="(max-width: 850px) 100vw, 800px"
              width={1200}
              height={647}
              loading="lazy"
              decoding="async"
              alt="Animated terminal demo of the Haft wizard creating a Spring Boot project and generating a resource"
              style={{
                maxWidth: '800px',
                width: '100%',
                height: 'auto',
                borderRadius: '12px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
              }}
            />
          </div>
          <figcaption style={{textAlign: 'center', marginTop: '1rem', fontSize: '0.95rem', opacity: 0.85}}>
            The demo walks through project setup and CRUD resource generation inside a single terminal session.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function ComparisonSection() {
  return (
    <section id="comparison" style={{padding: '4rem 0', backgroundColor: 'var(--ifm-background-surface-color)'}}>
      <div className="container">
        <Heading as="h2" style={{textAlign: 'center', marginBottom: '1rem'}}>
          Why choose Haft over Spring Initializr?
        </Heading>
        <p style={{textAlign: 'center', maxWidth: '760px', margin: '0 auto 2rem'}}>
          Spring Initializr is excellent at creating a new project, and the CLI builds on that starting point. The
          table below compares the two tools on the jobs developers repeat during a project's lifetime.
        </p>
        <div style={{maxWidth: '600px', margin: '0 auto'}}>
          <table style={{width: '100%'}}>
            <thead>
              <tr>
                <th></th>
                <th style={{textAlign: 'center'}}>Spring Initializr</th>
                <th style={{textAlign: 'center'}}>Haft</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Project Bootstrap</td>
                <td style={{textAlign: 'center'}}>Yes</td>
                <td style={{textAlign: 'center'}}>Yes</td>
              </tr>
              <tr>
                <td>Works Offline</td>
                <td style={{textAlign: 'center'}}>No</td>
                <td style={{textAlign: 'center'}}>Yes</td>
              </tr>
              <tr>
                <td>Resource Generation</td>
                <td style={{textAlign: 'center'}}>No</td>
                <td style={{textAlign: 'center'}}>Yes</td>
              </tr>
              <tr>
                <td>Dependency Management</td>
                <td style={{textAlign: 'center'}}>No</td>
                <td style={{textAlign: 'center'}}>Yes</td>
              </tr>
              <tr>
                <td>Terminal UI</td>
                <td style={{textAlign: 'center'}}>No</td>
                <td style={{textAlign: 'center'}}>Yes</td>
              </tr>
              <tr>
                <td>Lifecycle Companion</td>
                <td style={{textAlign: 'center'}}>No</td>
                <td style={{textAlign: 'center'}}>Yes</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{textAlign: 'center', maxWidth: '760px', margin: '2rem auto 0'}}>
          According to the <Link to="/docs/why-haft">project documentation</Link>, a typical CRUD resource consists of
          8 files: entity, repository, service interface, service implementation, controller, request DTO,
          response DTO, and mapper. For example, when you need those files for another entity, the tool generates them
          with your detected conventions instead of asking you to copy an older resource, which saves typing and
          keeps naming and package placement consistent across the codebase.
        </p>
      </div>
    </section>
  );
}

function AudienceSection() {
  return (
    <section id="who-is-it-for" style={{padding: '4rem 0', backgroundColor: 'var(--ifm-background-surface-color)'}}>
      <div className="container">
        <Heading as="h2" style={{textAlign: 'center', marginBottom: '1rem'}}>
          Who should use Haft, and when is it not the right tool?
        </Heading>
        <p style={{maxWidth: '820px', margin: '0 auto 1rem'}}>
          You will get the most value from this CLI if you build Spring Boot services in Java and repeat the same
          setup and CRUD scaffolding tasks across projects. It is particularly useful for teams that want consistent
          package layouts and naming across modules.
        </p>
        <ul style={{maxWidth: '820px', margin: '0 auto 1rem'}}>
          <li><strong>Best fit:</strong> Java teams that scaffold Spring Boot services often and want generated code to match their existing architecture.</li>
          <li><strong>Offline benefit:</strong> developers who need to create or configure projects without reliable internet access.</li>
          <li><strong>Not a replacement:</strong> a full IDE or a graphical project generator. If you only need a one-off download, <a href="https://start.spring.io/">Spring Initializr</a> already covers that job.</li>
        </ul>
        <p style={{maxWidth: '820px', margin: '0 auto'}}>
          However, the CLI is not a full IDE and it does not replace your application server or build tool. On the
          other hand, it becomes useful as soon as you need to generate code repeatedly after the initial bootstrap.
          If a point-and-click website fits your workflow better, keep using Spring Initializr and adopt it only for
          the later generation steps.
        </p>
      </div>
    </section>
  );
}

function CodeBlock({children}: {children: string}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{position: 'relative'}}>
      <pre style={{
        backgroundColor: 'var(--ifm-code-background)',
        padding: '1.5rem',
        borderRadius: '8px',
        overflow: 'auto',
        margin: 0,
      }}>
        <code>{children}</code>
      </pre>
      <button
        onClick={handleCopy}
        style={{
          position: 'absolute',
          top: '0.75rem',
          right: '0.75rem',
          background: 'var(--ifm-color-emphasis-200)',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          padding: '0.5rem',
          color: 'var(--ifm-color-content)',
          opacity: 0.7,
          transition: 'opacity 0.2s',
        }}
        onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
        onMouseOut={(e) => e.currentTarget.style.opacity = '0.7'}
        title={copied ? 'Copied!' : 'Copy to clipboard'}
      >
        {copied ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
        )}
      </button>
    </div>
  );
}

function QuickStartSection() {
  const quickStartCode = `# Install
curl -fsSL https://raw.githubusercontent.com/KashifKhn/haft/main/install.sh | bash

# Create a new project
haft init

# Generate a CRUD resource
cd my-project
haft generate resource User`;

  return (
    <section id="quick-start" style={{padding: '4rem 0'}}>
      <div className="container">
        <Heading as="h2" style={{textAlign: 'center', marginBottom: '1rem'}}>
          How do you install and run it?
        </Heading>
        <p style={{maxWidth: '760px', margin: '0 auto 1.5rem'}}>
          You can install the CLI on Linux, macOS, or Windows and start a project in a few minutes. The wizard supports
          3 build-tool formats (Maven, Gradle, and Gradle Kotlin DSL) and Java versions 17, 21, and 25; follow these
          steps for the common path, then replace the resource name and flags with your own values.
        </p>
        <Heading as="h3">Step-by-step</Heading>
        <ol style={{maxWidth: '760px', margin: '0 auto 2rem'}}>
          <li><strong>Install the CLI:</strong> run the install script below or use <code>go install</code>. You need Java 17 or newer for the generated project.</li>
          <li><strong>Create a project:</strong> run <code>haft init</code> and answer the wizard prompts for the project name, build tool, Java version, and dependencies.</li>
          <li><strong>Generate a resource:</strong> open the new project, then run <code>haft generate resource User</code> to create a complete CRUD resource.</li>
          <li><strong>Check your setup:</strong> run <code>haft doctor</code> to verify the environment and project configuration before you start coding.</li>
        </ol>
        <Heading as="h3">Commands at a glance</Heading>
        <div style={{maxWidth: '700px', margin: '0 auto'}}>
          <CodeBlock>{quickStartCode}</CodeBlock>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section id="faq" className="faq" style={{padding: '4rem 0', backgroundColor: 'var(--ifm-background-surface-color)'}}>
      <div className="container">
        <Heading as="h2" style={{textAlign: 'center', marginBottom: '1.5rem'}}>
          Frequently asked questions
        </Heading>
        <div style={{maxWidth: '820px', margin: '0 auto'}}>
          {faqItems.map((item) => (
            <details key={item.question} style={{marginBottom: '0.75rem', padding: '1rem', borderRadius: '8px', border: '1px solid var(--ifm-color-emphasis-200)'}}>
              <summary style={{cursor: 'pointer', fontWeight: 600}}>{item.question}</summary>
              <p style={{marginTop: '0.75rem', marginBottom: 0}}>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function SourcesSection() {
  return (
    <section id="sources" style={{padding: '3rem 0'}}>
      <div className="container">
        <Heading as="h2">Sources and further reading</Heading>
        <p style={{maxWidth: '820px'}}>
          According to the project documentation, the CLI uses the same dependency metadata as Spring Initializr, so
          its catalog matches the official Spring starters. For more detail, read the documentation and the upstream
          Spring resources linked below.
        </p>
        <Heading as="h3">Official Spring resources</Heading>
        <ul style={{maxWidth: '820px'}}>
          <li><a href="https://start.spring.io/">Spring Initializr</a> — the official project generator whose dependency metadata the CLI bundles.</li>
          <li><a href="https://spring.io/projects/spring-boot">Spring Boot</a> — the official project page and documentation for Spring Boot.</li>
          <li><a href="https://maven.apache.org/">Apache Maven</a> — one of the build tools the CLI supports for generated projects.</li>
          <li><a href="https://gradle.org/">Gradle</a> — the other build tool the CLI supports, including Kotlin DSL builds.</li>
          <li><a href="https://openjdk.org/">OpenJDK</a> — the open-source Java platform that runs generated Spring Boot projects.</li>
        </ul>
        <Heading as="h3">Project resources</Heading>
        <ul style={{maxWidth: '820px'}}>
          <li><a href="https://github.com/KashifKhn/haft">Source code on GitHub</a> — releases and the issue tracker.</li>
          <li><Link to="/docs/getting-started">Getting Started guide</Link> — installation and first-project walkthrough.</li>
          <li><Link to="/docs/why-haft">Why Haft?</Link> — documentation that explains the 8-file resource workflow.</li>
          <li><a href="https://github.com/KashifKhn/haft/blob/main/LICENSE">MIT License</a> — the license that governs the project.</li>
        </ul>
      </div>
    </section>
  );
}

function ConclusionSection() {
  return (
    <section id="conclusion" style={{padding: '2rem 0 4rem'}}>
      <div className="container">
        <Heading as="h2">Conclusion</Heading>
        <p style={{maxWidth: '820px'}}>
          We built Haft as a practical companion to Spring Initializr for Java teams that want to keep moving after a
          project is created. Try it if you value offline setup, an interactive terminal wizard, and repeatable CRUD
          generation; otherwise, keep using the tools that already fit your workflow. The project is open source
          under the MIT License, so you can review the code before you install it.
        </p>
        <Heading as="h3">About the maintainer</Heading>
        <p style={{maxWidth: '820px'}}>
          I am Kashif Khan, the maintainer of Haft. I created this CLI for Java developers who prefer to work from the
          terminal, and I keep the source code public under the MIT License so you can review it before installing.
        </p>
        <p style={{maxWidth: '820px', marginTop: '1rem', fontSize: '0.95rem'}}>
          Written by <Link to="/about">Kashif Khan</Link>. Last updated{' '}
          <time dateTime={LAST_UPDATED}>December 19, 2026</time>.
        </p>
      </div>
    </section>
  );
}

function StructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Haft',
        description: PAGE_DESCRIPTION,
        url: 'https://haft.kashifkhan.dev/',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Linux, macOS, Windows',
        license: 'https://opensource.org/licenses/MIT',
        author: {'@type': 'Person', name: 'Kashif Khan', url: 'https://github.com/KashifKhn'},
        offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
      },
      {
        '@type': 'WebPage',
        name: 'Haft — The Spring Boot CLI for Java Developers',
        description: PAGE_DESCRIPTION,
        url: 'https://haft.kashifkhan.dev/',
        dateModified: LAST_UPDATED,
        author: {'@type': 'Person', name: 'Kashif Khan', url: 'https://github.com/KashifKhn'},
        about: {'@type': 'SoftwareApplication', name: 'Haft'},
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {'@type': 'Answer', text: item.answer},
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}}
    />
  );
}

export default function Home(): ReactNode {
  return (
    <Layout title={PAGE_TITLE} description={PAGE_DESCRIPTION}>
      <StructuredData />
      <HomepageHeader />
      <main>
        <TableOfContents />
        <KeyTakeaways />
        <WhatIsHaft />
        <CoreConcepts />
        <HomepageFeatures />
        <DemoSection />
        <ComparisonSection />
        <AudienceSection />
        <QuickStartSection />
        <FaqSection />
        <SourcesSection />
        <ConclusionSection />
      </main>
    </Layout>
  );
}
