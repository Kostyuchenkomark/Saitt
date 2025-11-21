// Простейшая логика: мобильное меню и обработка формы
document.addEventListener('DOMContentLoaded', function() {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  navToggle.addEventListener('click', function() {
    mainNav.classList.toggle('open');
  });

  // Обработка формы
  const form = document.getElementById('leadForm');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    // Валидация простая
    if(!payload.phone || !payload.name){
      alert('Пожалуйста, заполните имя и телефон.');
      return;
    }

    // Пример: отправка на сервер (раскомментируйте и укажите свой endpoint)
    /*
    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(payload)
    })
    .then(r=>r.json())
    .then(res=>{
      alert('Спасибо! Мы свяжемся с вами.');
      form.reset();
    })
    .catch(err=>{
      alert('Ошибка отправки. Попробуйте позже.');
    });
    */

    // Мок-ответ:
    setTimeout(()=>{
      alert('Спасибо! Заявка принята. Мы свяжемся с вами в ближайшее время.');
      form.reset();
    }, 600);
  });
});