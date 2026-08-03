<script setup lang="ts">
type LandingContent = {
  title: string
  description: string
  hero: { eyebrow: string; title: string; description: string }
  crossposting: { eyebrow: string; title: string; intro: string; points: string[] }
  downloads: { title: string; description: string }
  wiki: { title: string; description: string }
  calendar: { title: string; description: string }
  moderation: { eyebrow: string; title: string; intro: string; points: string[] }
  plugins: { title: string; description: string }
}

const { data } = await useAsyncData('landing-page', () => queryCollection('landing').first())
const page = computed(() => data.value as unknown as LandingContent | null)

useSeoMeta({ title: 'One post, many forums' })
</script>

<template>
  <div v-if="page" class="site-shell">
    <SiteHeader />

    <main>
      <section class="hero section-pad" aria-labelledby="hero-title">
        <div class="hero__leaf hero__leaf--one" aria-hidden="true" />
        <div class="hero__leaf hero__leaf--two" aria-hidden="true" />
        <div class="wrap hero__grid">
          <div class="hero__copy">
            <p class="eyebrow">{{ page.hero.eyebrow }}</p>
            <h1 id="hero-title">{{ page.hero.title }}</h1>
            <p class="hero__lede">{{ page.hero.description }}</p>
            <div class="button-row" aria-label="Get started with Multiforum">
              <a class="button button--primary" href="https://www.topical.space/">Try the live demo</a>
              <a class="button button--secondary" href="https://docs.multiforum.net/">Read the docs</a>
              <a class="text-link" href="https://github.com/gennit-project/multiforum-nuxt">View on GitHub <span aria-hidden="true">↗</span></a>
            </div>
            <p class="license-line"><span aria-hidden="true">●</span> Open source · MIT licensed · Built with Nuxt and Neo4j</p>
          </div>

          <HeroCommunityGraphic />
        </div>
      </section>

      <section id="features" class="section-pad crosspost" aria-labelledby="crosspost-title">
        <div class="wrap split-layout">
          <div class="section-copy">
            <p class="eyebrow">{{ page.crossposting.eyebrow }}</p>
            <h2 id="crosspost-title">{{ page.crossposting.title }}</h2>
            <p class="section-intro">{{ page.crossposting.intro }}</p>
            <ul class="feature-list">
              <li v-for="point in page.crossposting.points" :key="point">{{ point }}</li>
            </ul>
            <a class="arrow-link" href="https://docs.multiforum.net/roles/users/creating-content#cross-posting">How crossposting works <span aria-hidden="true">→</span></a>
          </div>

          <CrosspostDiagram />
        </div>
      </section>

      <section class="section-pad tools" aria-labelledby="tools-title">
        <div class="wrap">
          <div class="section-heading section-heading--center">
            <p class="eyebrow">More than discussions</p>
            <h2 id="tools-title">A community’s shared memory and meeting place</h2>
          </div>

          <div class="tool-grid">
            <article class="tool-card tool-card--wide">
              <div class="tool-card__copy">
                <span class="tool-number">01</span>
                <h3>{{ page.downloads.title }}</h3>
                <p>{{ page.downloads.description }}</p>
                <a href="https://docs.multiforum.net/roles/forum-owners/downloads-setup">Explore downloads <span aria-hidden="true">→</span></a>
              </div>
              <div class="screen-frame screen-frame--downloads">
                <img src="/images/download-library.webp" alt="Multiforum download library with filters" loading="lazy">
              </div>
            </article>

            <article class="tool-card tool-card--wiki">
              <span class="tool-number">02</span>
              <h3>{{ page.wiki.title }}</h3>
              <p>{{ page.wiki.description }}</p>
              <div class="mini-shot"><img src="/images/wiki.webp" alt="A wiki page in Multiforum" loading="lazy"></div>
            </article>

            <article class="tool-card tool-card--green">
              <span class="tool-number">03</span>
              <h3>{{ page.calendar.title }}</h3>
              <p>{{ page.calendar.description }}</p>
              <a href="https://docs.multiforum.net/roles/users/creating-content#creating-events">Explore events <span aria-hidden="true">→</span></a>
              <div class="calendar-mark" aria-hidden="true"><span>12</span><small>Saturday</small></div>
            </article>
          </div>
        </div>
      </section>

      <section id="moderation" class="section-pad moderation" aria-labelledby="moderation-title">
        <div class="wrap moderation__grid">
          <div class="moderation__heading">
            <p class="eyebrow eyebrow--light">{{ page.moderation.eyebrow }}</p>
            <h2 id="moderation-title">{{ page.moderation.title }}</h2>
            <p>{{ page.moderation.intro }}</p>
            <div class="moderation__links">
              <a href="https://docs.multiforum.net/roles/moderators/opening-issues">Issues</a>
              <a href="https://docs.multiforum.net/roles/moderators/mod-actions">Mod actions</a>
              <a href="https://docs.multiforum.net/roles/moderators/giving-feedback">Giving feedback</a>
            </div>
          </div>
          <ol class="principle-list">
            <li v-for="(point, index) in page.moderation.points" :key="point">
              <span>{{ String(index + 1).padStart(2, '0') }}</span>
              <p>{{ point }}</p>
            </li>
          </ol>
        </div>
      </section>

      <section id="plugins" class="section-pad plugins" aria-labelledby="plugins-title">
        <div class="wrap plugin-card">
          <div class="plugin-card__mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div class="plugin-card__copy">
            <p class="eyebrow">Extensible by design</p>
            <h2 id="plugins-title">{{ page.plugins.title }}</h2>
            <p>{{ page.plugins.description }}</p>
          </div>
          <div class="plugin-card__links">
            <a class="button button--primary" href="https://github.com/gennit-project/multiforum-plugins">Browse plugins</a>
            <a class="arrow-link" href="https://docs.multiforum.net/roles/admins/plugin-pipelines">Plugin documentation <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section id="demo" class="section-pad demo" aria-labelledby="demo-title">
        <div class="wrap demo__inner">
          <div>
            <p class="eyebrow">See it in the wild</p>
            <h2 id="demo-title">Visit topical.space</h2>
            <p>Explore a running Multiforum instance. Browse communities, follow a crossposted discussion, and see how the pieces fit together.</p>
          </div>
          <a class="button button--primary button--large" href="https://www.topical.space/">Open the live site <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section id="self-host" class="section-pad self-host" aria-labelledby="self-host-title">
        <div class="wrap self-host__grid">
          <div>
            <p class="eyebrow">Make it yours</p>
            <h2 id="self-host-title">Run it yourself</h2>
            <p>Multiforum is MIT licensed. Host it for one community or build an interconnected home for several.</p>
          </div>
          <div class="repo-list">
            <a href="https://github.com/gennit-project/multiforum-nuxt">
              <span><small>Frontend</small><strong>multiforum-nuxt</strong></span><b aria-hidden="true">↗</b>
            </a>
            <a href="https://github.com/gennit-project/multiforum-backend">
              <span><small>Backend</small><strong>multiforum-backend</strong></span><b aria-hidden="true">↗</b>
            </a>
            <a href="https://docs.multiforum.net/roles/admins/self-hosting">
              <span><small>Guide</small><strong>Self-hosting documentation</strong></span><b aria-hidden="true">→</b>
            </a>
          </div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
