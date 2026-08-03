<script setup lang="ts">
const menuOpen = ref(false)
</script>

<template>
  <header class="site-header">
    <div class="wrap site-header__inner">
      <a class="wordmark" href="/" aria-label="Multiforum home">
        <img src="/favicon-32x32.png" alt="">
        <span>Multiforum</span>
      </a>

      <button class="menu-button" type="button" :aria-expanded="menuOpen" aria-controls="primary-nav" @click="menuOpen = !menuOpen">
        <span class="sr-only">Toggle navigation</span>
        <i /><i /><i />
      </button>

      <nav id="primary-nav" class="primary-nav" :class="{ 'primary-nav--open': menuOpen }" aria-label="Primary navigation">
        <a href="#features" @click="menuOpen = false">Features</a>
        <a href="https://www.topical.space/">Live demo</a>
        <a href="https://docs.multiforum.net/">Documentation</a>
        <a class="nav-github" href="https://github.com/gennit-project/multiforum-nuxt">GitHub <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  </header>
</template>
