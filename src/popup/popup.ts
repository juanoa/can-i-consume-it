import { getApiKey, setApiKey, clearCache, getCacheCount } from '../shared/storage';

document.addEventListener('DOMContentLoaded', async () => {
  const apiKeyInput = document.getElementById('apiKey') as HTMLInputElement;
  const toggleKeyButton = document.getElementById('toggleKey') as HTMLButtonElement;
  const toggleIcon = document.getElementById('toggleIcon') as HTMLSpanElement;
  const saveButton = document.getElementById('saveKey') as HTMLButtonElement;
  const keyStatus = document.getElementById('keyStatus') as HTMLParagraphElement;
  const cacheCountSpan = document.getElementById('cacheCount') as HTMLSpanElement;
  const clearCacheButton = document.getElementById('clearCache') as HTMLButtonElement;

  let isKeyVisible = false;
  let currentKey = '';

  async function loadCurrentState() {
    const apiKey = await getApiKey();
    if (apiKey) {
      currentKey = apiKey;
      apiKeyInput.value = maskKey(apiKey);
      showStatus('API key configured', 'success');
    }

    const count = await getCacheCount();
    cacheCountSpan.textContent = count.toString();
  }

  function maskKey(key: string): string {
    if (key.length <= 8) return '••••••••';
    return '••••••••' + key.slice(-4);
  }

  function showStatus(message: string, type: 'success' | 'error') {
    keyStatus.textContent = type === 'success' ? `✓ ${message}` : `✗ ${message}`;
    keyStatus.className = `popup__status popup__status--${type}`;
  }

  toggleKeyButton.addEventListener('click', () => {
    isKeyVisible = !isKeyVisible;
    if (isKeyVisible && currentKey) {
      apiKeyInput.type = 'text';
      apiKeyInput.value = currentKey;
      toggleIcon.textContent = '🙈';
    } else {
      apiKeyInput.type = 'password';
      if (currentKey) {
        apiKeyInput.value = maskKey(currentKey);
      }
      toggleIcon.textContent = '👁';
    }
  });

  apiKeyInput.addEventListener('focus', () => {
    if (currentKey && !isKeyVisible) {
      apiKeyInput.value = '';
      apiKeyInput.placeholder = 'Enter new key or leave empty to keep current';
    }
  });

  apiKeyInput.addEventListener('blur', () => {
    if (!apiKeyInput.value && currentKey) {
      apiKeyInput.value = maskKey(currentKey);
      apiKeyInput.placeholder = 'sk-...';
    }
  });

  saveButton.addEventListener('click', async () => {
    const inputValue = apiKeyInput.value.trim();

    if (!inputValue || inputValue === maskKey(currentKey)) {
      if (currentKey) {
        showStatus('No changes made', 'success');
      } else {
        showStatus('Please enter an API key', 'error');
      }
      return;
    }

    if (!inputValue.startsWith('sk-')) {
      showStatus('Invalid key format (should start with sk-)', 'error');
      return;
    }

    try {
      await setApiKey(inputValue);
      currentKey = inputValue;
      apiKeyInput.type = 'password';
      apiKeyInput.value = maskKey(inputValue);
      isKeyVisible = false;
      toggleIcon.textContent = '👁';
      showStatus('API key saved', 'success');
    } catch {
      showStatus('Failed to save API key', 'error');
    }
  });

  clearCacheButton.addEventListener('click', async () => {
    try {
      await clearCache();
      cacheCountSpan.textContent = '0';
      clearCacheButton.textContent = 'Cleared!';
      setTimeout(() => {
        clearCacheButton.textContent = 'Clear Cache';
      }, 1500);
    } catch {
      clearCacheButton.textContent = 'Error';
      setTimeout(() => {
        clearCacheButton.textContent = 'Clear Cache';
      }, 1500);
    }
  });

  await loadCurrentState();
});
