(() => {
  'use strict';
  const synth = window.speechSynthesis;
  const select = document.getElementById('voice');
  const status = document.getElementById('status');
  let voices = [];
  let selectedVoice = null;

  const isLithuanian = voice => /^lt(?:[-_]|$)/i.test(voice.lang || '');

  function refreshVoices() {
    if (!synth) {
      status.textContent = 'Web Speech API недоступен в этом браузере.';
      select.innerHTML = '<option value="">Озвучивание недоступно</option>';
      return;
    }
    voices = synth.getVoices().filter(isLithuanian);
    select.innerHTML = '';
    if (!voices.length) {
      select.innerHTML = '<option value="">Литовский голос не найден</option>';
      status.textContent = 'Установи литовский голос в настройках преобразования текста в речь Android и обнови страницу.';
      selectedVoice = null;
      return;
    }
    voices.forEach((voice, index) => {
      const option = document.createElement('option');
      option.value = String(index);
      option.textContent = voice.name + ' · ' + voice.lang + (voice.localService ? ' · локальный' : '');
      select.appendChild(option);
    });
    const preferred = voices.findIndex(v => v.localService) >= 0 ? voices.findIndex(v => v.localService) : 0;
    select.value = String(preferred);
    selectedVoice = voices[preferred];
    status.textContent = 'Найдено литовских голосов: ' + voices.length + '. Выбран: ' + selectedVoice.name + '.';
  }

  function speak(text) {
    if (!synth || !voices.length) {
      status.textContent = 'Нет доступного литовского голоса.';
      return;
    }
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    selectedVoice = voices[Number(select.value)] || voices[0];
    utterance.voice = selectedVoice;
    utterance.lang = selectedVoice.lang || 'lt-LT';
    utterance.rate = 0.88;
    utterance.pitch = 1;
    synth.speak(utterance);
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-say]');
    if (button) speak(button.dataset.say);
  });
  select.addEventListener('change', () => {
    selectedVoice = voices[Number(select.value)] || voices[0];
    status.textContent = 'Выбран голос: ' + selectedVoice.name + ' · ' + selectedVoice.lang;
  });
  document.getElementById('test').addEventListener('click', () => speak('Labas! Vanduo. Vandens. Vandenyje. Vandenys. Vandenų. Vandenyse. Prašom stiklinę vandens.'));
  document.getElementById('stop').addEventListener('click', () => synth && synth.cancel());

  const rememberButton = document.getElementById('remember');
  const cardStatus = document.getElementById('card-status');
  if (rememberButton && cardStatus) {
    rememberButton.addEventListener('click', () => {
      rememberButton.disabled = true;
      rememberButton.textContent = 'Запомнил ✓';
      cardStatus.textContent = 'Отметка действует только в этом демонстрационном просмотре.';
    });
  }

  if (synth) {
    refreshVoices();
    if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', refreshVoices);
    else synth.onvoiceschanged = refreshVoices;
  }
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      status.textContent += ' Не удалось зарегистрировать офлайн-режим.';
    });
  }
})();