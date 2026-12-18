<template>
  <div class="flex min-h-screen flex-col bg-primary-50 text-slate-900 antialiased">
    <Navbar />
    <main class="flex-1">
      <slot />
    </main>
    <Footer />
    <WhatsAppFloat />
  </div>
</template>
