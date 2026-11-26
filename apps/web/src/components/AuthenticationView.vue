<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  isChecking: boolean
  isSubmitting: boolean
  error: string
}>()

const emit = defineEmits<{
  login: [credentials: { username: string; password: string }]
}>()

const username = ref('')
const password = ref('')

function submitLogin() {
  emit('login', { username: username.value.trim(), password: password.value })
}
</script>

<template>
  <main class="auth-gate">
    <section class="auth-card" aria-labelledby="auth-title">
      <div class="auth-brand">
        <span class="auth-brand-mark"><i></i><i></i><i></i></span>
        <span><strong>ACL<span>studio</span></strong><small>EXTREME NETWORKS</small></span>
      </div>

      <template v-if="isChecking">
        <div class="auth-loading" role="status"><span class="auth-spinner"></span> Checking your session…</div>
      </template>
      <template v-else>
        <div class="auth-heading">
          <span class="auth-kicker">SECURE WORKSPACE</span>
          <h1 id="auth-title">Sign in</h1>
          <p>Enter the account credentials configured for this server.</p>
        </div>

        <form class="auth-form" @submit.prevent="submitLogin">
          <label>
            <span>Username</span>
            <input
              v-model="username"
              type="text"
              name="username"
              autocomplete="username"
              maxlength="100"
              required
              autofocus
            />
          </label>
          <label>
            <span>Password</span>
            <input
              v-model="password"
              type="password"
              name="password"
              autocomplete="current-password"
              maxlength="1024"
              required
            />
          </label>
          <p v-if="error" class="auth-error" role="alert">{{ error }}</p>
          <button type="submit" :disabled="props.isSubmitting">
            <span>{{ props.isSubmitting ? 'Signing in…' : 'Sign in' }}</span>
            <span aria-hidden="true">→</span>
          </button>
        </form>
      </template>

      <p class="auth-footnote"><span></span> Your connection is protected by a private session.</p>
    </section>
  </main>
</template>

<style scoped>
.auth-gate {
  display: grid;
  min-height: 100vh;
  place-items: center;
  padding: 28px;
  background:
    radial-gradient(ellipse at 10% 15%, #d5eeff 0, transparent 38%),
    linear-gradient(145deg, #eef7fc, #f6f9fc 55%, #e9f2f9);
}

.auth-card {
  width: min(100%, 430px);
  padding: 36px;
  border: 1px solid #dbe8f0;
  border-radius: 16px;
  background: rgba(255, 255, 255, .94);
  box-shadow: 0 22px 70px #28516f1a;
}

.auth-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 42px;
}

.auth-brand-mark {
  display: flex;
  width: 38px;
  height: 38px;
  align-items: flex-end;
  gap: 3px;
  padding: 8px;
  border: 1px solid #66b6df;
  border-radius: 11px;
  background: #087bbd;
}

.auth-brand-mark i {
  width: 5px;
  border-radius: 4px;
  background: #ffeb73;
}

.auth-brand-mark i:nth-child(1) { height: 8px; opacity: .7; }
.auth-brand-mark i:nth-child(2) { height: 14px; }
.auth-brand-mark i:nth-child(3) { height: 10px; opacity: .85; }

.auth-brand > span:last-child {
  display: grid;
  gap: 3px;
}

.auth-brand strong {
  color: #183451;
  font: 800 21px Manrope, sans-serif;
  letter-spacing: -.7px;
}

.auth-brand strong span { color: #168bc8; }
.auth-brand small { color: #8196a5; font: 500 9px var(--mono, monospace); letter-spacing: 1.35px; }

.auth-heading { margin-bottom: 25px; }
.auth-kicker { color: #178bc5; font: 500 10px var(--mono, monospace); letter-spacing: 1.3px; }
.auth-heading h1 { margin: 8px 0 6px; color: #183451; font: 700 34px Manrope, sans-serif; letter-spacing: -1px; }
.auth-heading p { margin: 0; color: #74889a; font-size: 14px; line-height: 1.5; }

.auth-form { display: grid; gap: 17px; }
.auth-form label { display: grid; gap: 7px; color: #536779; font-size: 13px; font-weight: 600; }
.auth-form input {
  width: 100%;
  height: 43px;
  padding: 0 12px;
  border: 1px solid #d9e4eb;
  border-radius: 7px;
  outline: 0;
  color: #213c52;
  background: #fbfdff;
  font-size: 14px;
}
.auth-form input:focus { border-color: #42a4d2; box-shadow: 0 0 0 3px #168bc81c; }
.auth-form button {
  display: flex;
  min-height: 45px;
  align-items: center;
  justify-content: space-between;
  margin-top: 3px;
  padding: 0 15px;
  border: 0;
  border-radius: 7px;
  color: #fff;
  background: #168bc8;
  font-size: 14px;
  font-weight: 650;
}
.auth-form button:hover:not(:disabled) { background: #087bbd; }
.auth-form button:disabled { cursor: wait; opacity: .7; }
.auth-form button span:last-child { font-size: 20px; }
.auth-error { margin: -4px 0 0; color: #af423f; font-size: 13px; }
.auth-loading { display: flex; min-height: 160px; align-items: center; justify-content: center; gap: 10px; color: #647d90; font-size: 14px; }
.auth-spinner { width: 16px; height: 16px; border: 2px solid #d8e8f1; border-top-color: #168bc8; border-radius: 50%; animation: auth-spin .8s linear infinite; }
.auth-footnote { display: flex; align-items: center; gap: 8px; margin: 28px 0 0; color: #8b9aa5; font-size: 11px; }
.auth-footnote span { width: 6px; height: 6px; border-radius: 50%; background: #4aa9d4; }

@keyframes auth-spin { to { transform: rotate(360deg); } }

:global(.app-shell[data-theme="dark"]) .auth-gate {
  background:
    radial-gradient(ellipse at 10% 15%, #132650 0, transparent 38%),
    linear-gradient(145deg, #0c1220, #101827 55%, #151329);
}
:global(.app-shell[data-theme="dark"]) .auth-card { border-color: #2a3950; background: #161f30f2; box-shadow: 0 22px 70px #0005; }
:global(.app-shell[data-theme="dark"]) .auth-brand strong, :global(.app-shell[data-theme="dark"]) .auth-heading h1 { color: #e1edfa; }
:global(.app-shell[data-theme="dark"]) .auth-brand small, :global(.app-shell[data-theme="dark"]) .auth-heading p, :global(.app-shell[data-theme="dark"]) .auth-form label, :global(.app-shell[data-theme="dark"]) .auth-footnote { color: #9aacc1; }
:global(.app-shell[data-theme="dark"]) .auth-form input { border-color: #33445b; color: #e3edf8; background: #101827; }
:global(.app-shell[data-palette="dark-blue"]) .auth-brand-mark { border-color: #1686dc; background: #0c416d; }

@media (max-width: 520px) {
  .auth-gate { padding: 16px; }
  .auth-card { padding: 27px 23px; }
  .auth-brand { margin-bottom: 34px; }
}
</style>
